"use client"

import { ChevronDown } from "lucide-react"

export type SelectOption = { value: string; label: string }

type NativeSelectProps = {
  id?: string
  label?: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  disabled?: boolean
  className?: string
  placeholder?: string
  variant?: "default" | "outlet"
}

export function NativeSelect({
  id,
  label,
  value,
  onChange,
  options,
  disabled,
  className = "",
  placeholder = "Pilih…",
  variant = "default",
}: NativeSelectProps) {
  const isOutlet = variant === "outlet"

  return (
    <div className={className}>
      {label ? (
        <label
          htmlFor={id}
          className={
            isOutlet
              ? "mb-1.5 block text-sm font-medium text-secondary-700"
              : "mb-1.5 block text-sm font-medium text-neutral-800"
          }
        >
          {label}
        </label>
      ) : null}
      <div className="relative">
        <select
          id={id}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={
            isOutlet
              ? "w-full appearance-none rounded-lg border border-neutral-light-300 bg-white py-2.5 pl-3 pr-10 text-sm text-secondary-900 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
              : "w-full appearance-none rounded-lg border border-neutral-300 bg-white py-2.5 pl-3 pr-10 text-sm text-neutral-900 outline-none focus:border-black focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:bg-neutral-100"
          }
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className={
            isOutlet
              ? "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400"
              : "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
          }
          aria-hidden
        />
      </div>
    </div>
  )
}
