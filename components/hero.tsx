"use client"

import { useId, useMemo, useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Search } from "lucide-react"

/** Tipe data untuk slide hero */
export type HeroSlide = {
  src: string
  alt?: string
  type?: "image" | "video"
  poster?: string
  /** Tautan eksternal untuk tombol search saat slide ini aktif (menggantikan `searchHref` global jika diisi). */
  searchHref?: string
  /** Label aksesibilitas untuk tombol search pada slide ini. */
  searchAriaLabel?: string
  /** Judul hero saat slide ini aktif (fallback: prop `title` di `<Hero />`). */
  title?: string
  /** Deskripsi hero saat slide ini aktif (fallback: prop `rightText` di `<Hero />`). */
  description?: string
}

interface HeroProps {
  title?: string
  rightText?: string
  backgroundImage?: string
  compact?: boolean
  fullscreenMobile?: boolean
  objectPosition?: string
  slides?: HeroSlide[]
  searchHref?: string
  searchAriaLabel?: string
  /**
   * Judul halaman untuk SEO & outline dokumen (satu `<h1>`).
   * Jika diisi, teks hero yang terlihat (per slide) tidak lagi memakai `<h1>` supaya tidak ada duplikasi;
   * tampilan tetap sama via elemen lain dengan class yang sama.
   */
  documentHeading?: string
}

// Shape Hero Desktop
const HERO_CLIP_PATH_D =
  "M1400 471C1400 498.614 1377.61 521 1350 521H1325.31C1297.7 521 1275.31 543.386 1275.31 571C1275.31 598.614 1252.93 621 1225.31 621H50C22.3858 621 0 598.614 0 571V230C0 202.386 22.3858 180 50 180H515C537.614 180 560 157.614 560 130V60C560 32.3858 582.386 10 610 10H1350C1377.61 10 1400 32.3858 1400 60V471Z"

function desktopImagePreserveAspectRatio(objectPosition: string) {
  if (objectPosition === "top") return "xMidYMin slice"
  if (objectPosition === "bottom") return "xMidYMid slice"
  if (objectPosition === "left") return "xMinYMid slice"
  if (objectPosition === "right") return "xMaxYMid slice"
  return "xMidYMax slice"
}

export default function Hero({
  title = "Our Story, Vision, and Values",
  rightText = "Learn About Our Commitment to excellence, innovation, and the principles that guide our work every day.",
  backgroundImage = "/image/HERO.webp",
  compact = false,
  fullscreenMobile = false,
  objectPosition = "center",
  slides,
  searchHref = "https://burgerbangorindonesia.com/",
  searchAriaLabel = "Buka tautan terkait slide hero",
  documentHeading,
}: HeroProps) {
  const clipId = useId().replace(/:/g, "")

  const items = useMemo<HeroSlide[]>(
    () =>
      slides?.length
        ? slides.map(s => ({ ...s, type: s.type ?? "image" }))
        : [{ src: backgroundImage, type: "image" as const, alt: "" }],
    [slides, backgroundImage]
  )

  const [activeIndex, setActiveIndex] = useState(0)
  const desktopViewportRef = useRef<HTMLDivElement>(null)
  const dragStartXRef = useRef(0)
  const dragDeltaXRef = useRef(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  // ✅ AUTO SLIDE
  useEffect(() => {
    if (items.length <= 1 || isDragging) return

    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % items.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [items.length, isDragging])

  const showCarouselIndicators = items.length > 1
  const par = desktopImagePreserveAspectRatio(objectPosition)
  const desktopTrackOffset = -activeIndex * 1400 + dragOffset

  const activeSlide = items[Math.min(activeIndex, Math.max(0, items.length - 1))] ?? items[0]
  const effectiveSearchHref =
    (activeSlide?.searchHref?.trim() || searchHref?.trim() || "")
  const effectiveSearchAriaLabel =
    activeSlide?.searchAriaLabel?.trim() || searchAriaLabel

  const displayTitle = activeSlide?.title?.trim() || title
  const displayDescription = activeSlide?.description?.trim() || rightText

  const heroTitleClassName =
    "font-futura text-4xl font-black leading-tight tracking-tighter text-white md:text-3xl md:!leading-[1.6] md:tracking-tight md:text-black"

  const handleDesktopPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (items.length <= 1) return
    if (window.innerWidth < 768) return

    dragStartXRef.current = e.clientX
    dragDeltaXRef.current = 0
    setDragOffset(0)
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDesktopPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const deltaPx = e.clientX - dragStartXRef.current
    const viewportWidth = desktopViewportRef.current?.clientWidth ?? 0
    if (!viewportWidth) return

    // Konversi piksel viewport ke koordinat viewBox SVG (1400).
    const deltaSvgUnits = deltaPx * (1400 / viewportWidth)
    dragDeltaXRef.current = deltaSvgUnits
    setDragOffset(deltaSvgUnits)
  }

  const handleDesktopPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    e.currentTarget.releasePointerCapture(e.pointerId)

    const threshold = 140
    const delta = dragDeltaXRef.current
    let nextIndex = activeIndex

    if (delta <= -threshold) {
      nextIndex = Math.min(items.length - 1, activeIndex + 1)
    } else if (delta >= threshold) {
      nextIndex = Math.max(0, activeIndex - 1)
    }

    setActiveIndex(nextIndex)
    setIsDragging(false)
    setDragOffset(0)
    dragDeltaXRef.current = 0
  }

  return (
    <section
      className={`w-full bg-white ${
        fullscreenMobile
          ? "h-svh overflow-hidden md:h-auto md:pt-0 md:pb-1"
          : compact
            ? "pt-6 pb-4 md:pt-10 md:pb-5"
            : "h-svh overflow-hidden md:h-auto md:pt-10 md:pb-10"
      }`}
    >
      <div className="h-full w-full md:mx-auto md:max-w-[1292px] md:px-6">
        <div className="relative h-full w-full">
          <div
            className={`relative w-full overflow-hidden md:mx-auto md:w-[1200px] ${
              fullscreenMobile
                ? "h-full md:h-[700px]"
                : compact
                  ? "h-[255px] md:h-[700px]"
                  : "h-full md:h-[700px]"
            }`}
          >
            {/* HEADER TEXT */}
            <div className="absolute inset-x-0 bottom-24 z-30 px-6 md:static md:z-10 md:px-0 md:pl-3 md:pt-23">
              <div
                key={activeIndex}
                className="flex flex-col gap-4 md:max-w-[680px] md:gap-0"
              >
                {documentHeading?.trim() ? (
                  <>
                    <h1 className="sr-only">{documentHeading.trim()}</h1>
                    <div className={heroTitleClassName}>{displayTitle}</div>
                  </>
                ) : (
                  <h1 className={heroTitleClassName}>{displayTitle}</h1>
                )}
                <p className="font-futura text-lg leading-relaxed text-white md:max-w-[450px] md:text-xl md:!leading-snug md:text-secondary-300">
                  {displayDescription}
                </p>
              </div>
            </div>

            {/* MOBILE VIEW */}
            <div className="absolute inset-0 md:hidden">
              {items.map((item, i) => {
                const isActive = i === activeIndex
                const isFirstSlide = i === 0

                return item.type === "video" ? (
                  <video
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  />
                ) : (
                  <div
                    key={item.src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt ?? ""}
                      fill
                      sizes="100vw"
                      quality={82}
                      priority={isFirstSlide}
                      fetchPriority={isFirstSlide ? "high" : "low"}
                      className="object-cover"
                    />
                  </div>
                )
              })}
            </div>

            <div className="absolute inset-0 z-0 bg-black/40 md:hidden" />

            {/* DESKTOP VIEW */}
            <div
              ref={desktopViewportRef}
              className={`absolute inset-0 z-[1] hidden overflow-hidden md:block ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
              onPointerDown={handleDesktopPointerDown}
              onPointerMove={handleDesktopPointerMove}
              onPointerUp={handleDesktopPointerUp}
              onPointerCancel={handleDesktopPointerUp}
            >
              <svg
                className="h-full w-full"
                viewBox="0 0 1400 621"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                    <path d={HERO_CLIP_PATH_D} />
                  </clipPath>
                </defs>

                <g clipPath={`url(#${clipId})`}>
                  <g
                    style={{
                      transform: `translateX(${desktopTrackOffset}px)`,
                      transition: isDragging ? "none" : "transform 420ms ease-out",
                    }}
                  >
                    {items.map((item, i) =>
                      item.type === "video" ? (
                        <foreignObject
                          key={item.src}
                          width="1400"
                          height="621"
                          x={String(i * 1400)}
                          y="0"
                        >
                          <div style={{ width: "1400px", height: "621px" }}>
                            <video
                              src={item.src}
                              poster={item.poster}
                              muted
                              loop
                              playsInline
                              autoPlay
                              draggable={false}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "fill",
                                pointerEvents: "none",
                              }}
                            />
                          </div>
                        </foreignObject>
                      ) : (
                        <image
                          key={item.src}
                          href={item.src}
                          x={String(i * 1400)}
                          y="0"
                          width="1400"
                          height="621"
                          preserveAspectRatio={par}
                          style={{ pointerEvents: "none" }}
                        />
                      )
                    )}
                  </g>
                </g>
              </svg>
            </div>

            {/* DOTS */}
            {showCarouselIndicators && (
              <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-16">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full border border-white bg-black transition-all duration-300 md:h-2.5 ${
                      i === activeIndex
                        ? "w-7 opacity-100 md:w-9"
                        : "w-2 opacity-40 hover:opacity-70 md:w-2.5"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* SEARCH BUTTON — href mengikuti slide aktif (desktop) */}
            {effectiveSearchHref ? (
              <div className="absolute bottom-0 right-0 z-10 hidden md:bottom-[82px] md:right-[19px] md:block">
                <a
                  key={`${activeIndex}-${effectiveSearchHref}`}
                  href={effectiveSearchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={effectiveSearchAriaLabel}
                  className="flex h-[70px] w-[70px] items-center justify-center rounded-full border border-black bg-black !text-white shadow-lg transition-transform hover:scale-109"
                >
                  <Search className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}