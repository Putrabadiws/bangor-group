import Link from "next/link"

type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  /** Warna & tipografi mengikuti design system halaman outlet. */
  variant?: "default" | "outlet"
}

export default function Breadcrumb({ items, variant = "default" }: BreadcrumbProps) {
  const isOutlet = variant === "outlet"

  return (
    <nav
      aria-label="Breadcrumb"
      className={
        isOutlet
          ? "text-b3 flex flex-wrap items-center gap-2"
          : "flex flex-wrap items-center gap-2 text-sm text-neutral-500"
      }
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={
                  isOutlet
                    ? "text-secondary-300 transition hover:text-primary-500"
                    : "transition hover:text-black"
                }
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={
                  isLast
                    ? isOutlet
                      ? "font-medium text-secondary-900"
                      : "text-black"
                    : undefined
                }
              >
                {item.label}
              </span>
            )}
            {!isLast ? (
              <span className={isOutlet ? "text-secondary-300" : undefined} aria-hidden>
                /
              </span>
            ) : null}
          </span>
        )
      })}
    </nav>
  )
}
