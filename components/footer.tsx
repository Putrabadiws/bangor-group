import React from "react"
import Link from "next/link"
import Image from "next/image"

const quickMenuItems = [
  { label: "Career", href: "/career" },
  { label: "Brand", href: "/brands" },
  { label: "Partnership", href: "/collaboration" },
]

const communityItems = [
  { label: "Goes to School", href: "/community/bangor-goes-to-school" },
  { label: "Berbagi", href: "/community/bangor-berbagi" },
  { label: "Festival", href: "https://bangorfest.com/" },
]

const companyItems = [
  { label: "About Us", href: "/about-us" },
  { label: "Brand", href: "/brands" },
  { label: "Partnership", href: "/collaboration" },
]

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/people/Burger-Bangor/61561635072082/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/bangorgroup", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@BangorGroup", icon: "youtube" },
  { name: "TikTok", href: "https://www.tiktok.com/@burgerbangor.official", icon: "tiktok" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/bangor-group-indonesia/", icon: "linkedin" },
]

function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="stroke-current">
      <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="stroke-current">
      <path d="M17.5 6.5H17.51M7 2H17C19.7614 2 22 4.23858 22 7V17C22 19.7614 19.7614 22 17 22H7C4.23858 22 2 19.7614 2 17V7C2 4.23858 4.23858 2 7 2Z" strokeWidth="2"/>
      <circle cx="12" cy="12" r="3.5" strokeWidth="2"/>
    </svg>
  )
}

function YoutubeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="stroke-current">
      <rect x="2" y="5" width="20" height="14" rx="3" strokeWidth="2"/>
      <path d="M10 9L15 12L10 15V9Z" strokeWidth="2"/>
    </svg>
  )
}

function TiktokIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 2v12.5a4.5 4.5 0 1 1-3-4.24V8.1a6.5 6.5 0 1 0 5 6.34V6.6c1.3 1 2.8 1.6 4.4 1.7V5.9c-2.2-.2-4-1.8-4.4-3.9H14z"/>
    </svg>
  )
}

function XIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="stroke-current">
      <path d="M4 4L20 20M20 4L4 20" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function LinkedinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="stroke-current">
      <rect x="2" y="2" width="20" height="20" rx="3" strokeWidth="2" />
      <path d="M7.5 10.5V16.5" strokeWidth="2" strokeLinecap="round" />
      <path d="M11.5 16.5V13.25C11.5 12.25 12.25 11.5 13.25 11.5C14.25 11.5 15 12.25 15 13.25V16.5" strokeWidth="2" strokeLinecap="round" />
      <circle cx="7.5" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socialIconsMobile: Record<string, React.ReactNode> = {
  facebook: <FacebookIcon size={19} />,
  instagram: <InstagramIcon size={19} />,
  youtube: <YoutubeIcon size={19} />,
  tiktok: <TiktokIcon size={19} />,
  linkedin: <LinkedinIcon size={19} />,
  x: <XIcon size={19} />,
}

const socialIconsDesktop: Record<string, React.ReactNode> = {
  facebook: <FacebookIcon />,
  instagram: <InstagramIcon />,
  youtube: <YoutubeIcon />,
  tiktok: <TiktokIcon />,
  linkedin: <LinkedinIcon />,
  x: <XIcon />,
}

export default function Footer() {
  return (
    <footer className="Footer w-full px-10 md:px-20 pt-8 md:pt-10 pb-10 bg-stone-950 flex flex-col justify-center items-center gap-14 md:gap-16">

      <div className="FooterContainer w-full max-w-[1536px] flex flex-col justify-start items-start gap-9 md:gap-16">

        {/* TOP */}
        <div className="Container w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-3.5 md:gap-8">

          <Link href="/" className="Logo w-20 h-8 md:w-35 md:h-18 relative shrink-0">
            <Image
              src="/bangor_putih.png"
              alt="Bangor Group"
              width={113}
              height={46}
              className="object-contain w-full h-full"
            />
          </Link>

          <div className="Menu w-full md:w-auto flex flex-col md:flex-row justify-start md:justify-end items-start gap-3.5 md:gap-4">

            <div className="flex flex-col gap-2.5 max-w-[370px]">
              <div className="text-white text-sm md:text-xl font-medium uppercase leading-5 md:leading-6">
                Location
              </div>

              <div className="text-white text-sm md:text-lg font-regular leading-4 md:leading-5">
                Rukan Greatwall, Jl. Green Lake City Boulevard No.25 Blok A29-30,
                Petir, Cipondoh, Tangerang City, Banten 15147
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="text-white text-sm md:text-xl font-medium leading-5 md:leading-6">
                Email
              </div>

              <a
                href="mailto:bangorgroup@gmail.com"
                className="text-white text-xs md:text-lg underline hover:text-neutral-300"
              >
                bangorgroup@gmail.com
              </a>
            </div>

          </div>
        </div>

        {/* MENU */}
        <div className="Container w-full flex flex-col md:flex-row justify-start items-start gap-3.5 md:gap-14">

          <div className="w-full grid grid-cols-2 gap-x-10 gap-y-3.5 md:contents">

            {/* QUICK MENU */}
            <div className="flex flex-col gap-3.5">
              <div className="text-white text-sm md:text-2xl font-semibold uppercase">
                Quick Menu
              </div>

              <div className="flex flex-col gap-1">
                {quickMenuItems.map((item) => (
                  <Link key={item.label} href={item.href} className="footer-menu-link text-white text-xs md:text-xl transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* COMMUNITY */}
            <div className="flex flex-col gap-3.5">
              <div className="text-white text-sm md:text-2xl font-semibold uppercase">
                Community
              </div>

              <div className="flex flex-col gap-1">
                {communityItems.map((item) => (
                  <Link key={item.label} href={item.href} className="footer-menu-link text-white text-xs md:text-xl transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* COMPANY */}
            <div className="flex flex-col gap-3.5">
              <div className="text-white text-sm md:text-2xl font-semibold uppercase">
                Company
              </div>

              <div className="flex flex-col gap-1">
                {companyItems.map((item) => (
                  <Link key={item.label} href={item.href} className="footer-menu-link text-white text-xs md:text-xl transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* SOCIAL */}
            <div className="flex flex-col gap-3.5 md:px-5">
              <div className="text-white text-sm md:text-2xl font-semibold">
                Social Media
              </div>

              <div className="flex flex-wrap gap-3.5">

                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-8 items-center justify-center rounded-lg border border-secondary-900 bg-secondary-900 p-1.5 text-white transition hover:border-lime-700 hover:bg-lime-700 md:size-10 md:rounded-xl md:p-2"
                  >
                    <span className="md:hidden">{socialIconsMobile[s.icon]}</span>
                    <span className="hidden md:inline">{socialIconsDesktop[s.icon]}</span>
                  </a>
                ))}

              </div>
            </div>

          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="Container w-full flex flex-col sm:flex-row justify-start items-start gap-2.5 border-t border-white/20 pt-6 md:pt-8">
          <div className="text-white text-[10px] md:text-sm">
            © {new Date().getFullYear()} Burger Bangor Indonesia
          </div>
        </div>

      </div>
    </footer>
  )
}