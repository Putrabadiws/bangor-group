import type { FilterOptionsResponse, FilterOptionCity } from "@/lib/types/store"

function num(v: unknown): number | null {
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

/** Ambil province id dari satu baris kota (berbagai bentuk response API). */
export function getCityRowProvinceId(city: Record<string, unknown>): number | null {
  return (
    num(city.province_id) ??
    num(city.provinceId) ??
    num((city.province as { id?: unknown } | undefined)?.id) ??
    null
  )
}

export type NormalizedCityOption = {
  id: string | number
  name: string
  provinceId: number
  count?: number
}

/**
 * Gabungkan kota dari array `cities` datar atau dari `provinces[].cities` bila datar kosong.
 */
/** API kadang mengembalikan non-array; hindari for..of pada nilai non-iterable. */
export function ensureArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : []
}

export function normalizeCitiesFromFilterOptions(
  options: FilterOptionsResponse | null
): NormalizedCityOption[] {
  if (!options) return []

  const flat = ensureArray<FilterOptionCity>(options.cities)
  if (flat.length > 0) {
    const out: NormalizedCityOption[] = []
    for (const c of flat) {
      const rec = c as FilterOptionCity & Record<string, unknown>
      const pid = getCityRowProvinceId(rec)
      if (pid == null) continue
      const displayName = String(rec.name ?? rec.label ?? "")
      if (!displayName) continue
      out.push({
        id: rec.id,
        name: displayName,
        provinceId: pid,
        count: rec.count,
      })
    }
    if (out.length > 0) return out
  }

  const provinces = ensureArray<Record<string, unknown>>(options.provinces)
  const out: NormalizedCityOption[] = []
  for (const p of provinces) {
    const pRec = p
    const nested = ensureArray<Record<string, unknown>>(pRec.cities)
    if (nested.length === 0) continue
    const pid = num(p.id)
    if (pid == null) continue
    for (const c of nested) {
      const rawId = c.id
      if (rawId === undefined || rawId === null) continue
      let id: string | number | null = null
      if (typeof rawId === "string" || typeof rawId === "number") {
        id = rawId
      } else {
        const n = num(rawId)
        if (n != null) id = n
      }
      if (id === null) continue
      const countRaw = c.count
      out.push({
        id,
        name: String(c.name ?? ""),
        provinceId: pid,
        count:
          typeof countRaw === "number"
            ? countRaw
            : countRaw != null && Number.isFinite(Number(countRaw))
              ? Number(countRaw)
              : undefined,
      })
    }
  }
  return out
}
