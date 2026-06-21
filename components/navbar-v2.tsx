"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, Mail, MapPin } from "lucide-react"
import { CONTACT_US_ENABLED, CONTACT_US_HREF, OUTLET_FINDER_ENABLED } from "@/lib/config/outlet-feature"

const navItems = [
  { label: "About us", href: "/about-us" },
  { label: "Brands", href: "/brands" },
  { label: "Collaboration", href: "/collaboration" },
  { label: "Community", href: "/community" },
  { label: "Career", href: "/career" },
  { label: "News", href: "/news" },
]

export default function NavbarV2() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const mobileNavRef = useRef<HTMLDivElement>(null)

  // 1. Klik di luar untuk menutup (Diperbaiki logic-nya)
  useEffect(() => {
    if (!mobileOpen) return
    const handleOutsideClick = (e: MouseEvent) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    // Menggunakan mousedown agar lebih kompatibel dengan klik Link
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [mobileOpen])

  // 2. Logika Scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsAtTop(currentScrollY <= 10)
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        if (!mobileOpen) setVisible(false) // Jangan sembunyikan jika menu mobile terbuka
      } else {
        setVisible(true)
      }
      setLastScrollY(currentScrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY, mobileOpen])

  return (
    <header
      className={`fixed left-0 right-0 z-[100] transition-all duration-500 ${
        isAtTop ? "top-0" : "top-4"
      } ${
        visible ? "translate-y-0" : "-translate-y-[150%]"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-in-out ${
          isAtTop 
            ? "w-full max-w-full px-0" 
            : "w-[92%] max-w-[1100px] px-0"
        }`}
      >
        {/* ================= MOBILE NAVBAR ================= */}
        <div ref={mobileNavRef} className="relative md:hidden">
          <div
            className={`relative z-[120] flex items-center justify-between px-6 py-3.5 transition-all duration-500 ${
              isAtTop
                ? "bg-black/80 backdrop-blur-md border-b border-white/10"
                : "rounded-full border border-white/15 bg-black/70 backdrop-blur-lg shadow-xl"
            }`}
          >
            <Link href="/" onClick={() => setMobileOpen(false)} className="flex shrink-0 items-center">
              <Image src="/icon.png" alt="Logo" width={38} height={26} className="object-contain" />
            </Link>
            
            <button 
              onClick={() => setMobileOpen(!mobileOpen)} 
              className="p-1 text-white transition-transform active:scale-90"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* PANEL MENU MOBILE */}
          <div
            className={`absolute left-0 right-0 top-full mt-3 origin-top z-[110] transition-all duration-300 ease-out ${
              mobileOpen 
                ? "scale-y-100 opacity-100 pointer-events-auto" 
                : "scale-y-95 opacity-0 pointer-events-none"
            }`}
          >
            <div className="mx-auto w-full rounded-[2rem] border border-white/15 bg-[#121212] p-6 backdrop-blur-2xl shadow-2xl">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href))
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      
                      // Menambahkan padding besar (py-3) agar area klik luas
                      className={`text-lg font-semibold py-3 px-2 rounded-xl transition-colors block w-full !text-white ${
                        isActive ? "bg-white/10" : "hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}
                <div className="h-[1px] w-full bg-white/10 my-3" />
                {OUTLET_FINDER_ENABLED ? (
                  <Link
                    href="/outlet"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-bold text-black transition-transform active:scale-95"
                  >
                    <MapPin size={16} />
                    Temukan Outlet
                  </Link>
                ) : CONTACT_US_ENABLED && CONTACT_US_HREF.startsWith("/") ? (
                  <Link
                    href={CONTACT_US_HREF}
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-bold text-black transition-transform active:scale-95"
                  >
                    <Mail size={16} />
                    Contact Us
                  </Link>
                ) : CONTACT_US_ENABLED ? (
                  <a
                    href={CONTACT_US_HREF}
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-bold text-black transition-transform active:scale-95"
                  >
                    <Mail size={16} />
                    Contact Us
                  </a>
                ) : (
                  <span
                    className="flex w-full cursor-default items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-bold text-black transition-transform active:scale-95"
                    aria-disabled="true"
                  >
                    <Mail size={16} />
                    Contact Us
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP NAVBAR ================= */}
        <nav 
          className={`hidden md:flex items-center justify-between gap-10 w-full mx-auto px-8 py-3.5 transition-all duration-500 ease-in-out ${
            isAtTop 
              ? "bg-white backdrop-blur-md " 
              : "rounded-full bg-black/60 backdrop-blur-lg border border-white/35 shadow-2xl"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center transition-transform hover:scale-105">
            <Image src="/icon.png" alt="Logo" width={42} height={30} className="object-contain" />
          </Link>

          <div className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link key={item.label} href={item.href} className="group relative py-1">
                  <span className={`text-[14px] font-medium tracking-wide transition-colors ${
                    isAtTop
                      ? isActive
                        ? "text-black"
                        : "text-black/60 group-hover:text-black"
                      : isActive
                        ? "text-white"
                        : "text-white/75 group-hover:text-white"
                  }`}>
                    {item.label}
                  </span>
                  <span className={`absolute -bottom-0.5 left-0 right-0 h-[1.5px] origin-left transition-transform duration-300 ${
                    isAtTop ? "bg-black" : "bg-white"
                  } ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
                </Link>
              )
            })}
          </div>

          {OUTLET_FINDER_ENABLED ? (
            <Link
              href="/outlet"
              className={`inline-flex items-center gap-2 justify-center rounded-full px-7 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                isAtTop
                  ? "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900"
                  : "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 "
              }`}
            >
              <MapPin size={14} />
              Temukan Outlet
            </Link>
          ) : CONTACT_US_ENABLED && CONTACT_US_HREF.startsWith("/") ? (
            <Link
              href={CONTACT_US_HREF}
              className={`inline-flex items-center gap-2 justify-center rounded-full px-7 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                isAtTop
                  ? "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900"
                  : "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 "
              }`}
            >
              <Mail size={14} />
              Contact Us
            </Link>
          ) : CONTACT_US_ENABLED ? (
            <a
              href={CONTACT_US_HREF}
              className={`inline-flex items-center gap-2 justify-center rounded-full px-7 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                isAtTop
                  ? "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 "
                  : "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 "
              }`}
            >
              <Mail size={14} />
              Contact Us
            </a>
          ) : (
            <span
              className={`inline-flex cursor-default items-center justify-center gap-2 rounded-full px-7 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                isAtTop
                  ? "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 hover:border-black"
                  : "border border-white bg-secondary-900 !text-white hover:bg-white hover:!text-secondary-900 hover:border-black"
              }`}
              aria-disabled="true"
            >
              <Mail size={14} />
              Contact Us
            </span>
          )}
        </nav>
      </div>
    </header>
  )
}