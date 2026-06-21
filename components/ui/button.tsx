import React from "react"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode
}

/** Tombol generik; font mengikuti body (`--font-button` di globals, default = `--font-sans`). */
export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      style={{ fontFamily: "var(--font-button, var(--font-sans))", ...props.style }}
      className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${props.className ?? ""}`}
    >
      {children}
    </button>
  )
}
