import { parseResponseJson } from "@/lib/api/parse-response-json"

/** Default mengarah ke API Burger Bangor (outlet `/sites/{slug}/stores`, berita, dll.). */
const API_BASE_URL =
  process.env.NEWS_API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "https://api.burgerbangorindonesia.id/api/v1"

export function getApiBaseUrl() {
  return API_BASE_URL
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("Missing NEWS_API_BASE_URL or NEXT_PUBLIC_API_BASE_URL.")
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
  })

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`)
  }

  return parseResponseJson<T>(res)
}
