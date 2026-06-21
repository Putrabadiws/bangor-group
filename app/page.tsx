// D:\bangor-group\app\page.tsx

import type { Metadata } from "next"
import Hero from "@/components/hero"
import Overview from "@/components/about/overview"
import VisiMisi from "@/components/about/visi-misi"
import Achievements from "@/components/about/achievements"
import Values from "@/components/about/values"
import History from "@/components/about/history"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bangorgroup.com"
const ogImage = `${siteUrl}/images/logo/brand_primary.webp`

export const metadata: Metadata = {
  title: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
  description:
    "Kenali Bangor Group Indonesia sebagai perusahaan di balik Burger Bangor. Temukan visi, misi, dan perjalanan kami membangun brand F&B terbesar di Indonesia.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
    description:
      "Melalui kolaborasi, pertumbuhan, dan budaya excellence, Bangor mendukung perjalanan intern menuju pemimpin masa depan.",
    url: `${siteUrl}/`,
    images: [{ url: ogImage }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
    description:
      "Melalui kolaborasi, pertumbuhan, dan budaya excellence, Bangor mendukung perjalanan intern menuju pemimpin masa depan.",
    images: [ogImage],
  },
}

export default function HomePage() {
  return (
    <main>
      <Hero
        compact
        fullscreenMobile
        objectPosition="bottom"
        documentHeading="Bangor Group Story, Vision, and Values"
        // SEMUA PENGATURAN KONTEN ADA DI SINI
        slides={[
          {
            src: "/image/HERO/HER.webp",
            alt: "Bangor Group Team",
            type: "image",
            title: "Our Story, Vision, and Values",
            description:
              "Learn about our commitment to excellence, innovation, and the principles that guide our work every day.",
            searchHref: "https://www.instagram.com/bangorgroup",
            searchAriaLabel: "Buka Instagram Bangor Group",
          },
          {
            src: "/video/hero/burgerbangor.mp4",
            alt: "Maskot Bangor Barboy",
            type: "video",
            title: "Burger Bangor",
            description:
              "Rasa yang bikin nagih — nikmati burger kekinian dengan kualitas terbaik dari dapur kami.",
            searchHref: "https://burgerbangorindonesia.com/",
            searchAriaLabel: "Buka situs Burger Bangor Indonesia",
          },
          {
            src: "/video/hero/bangorfest.mp4",
            alt: "Bangorfest 2026 Video",
            type: "video",
            poster: "/HERO.png",
            title: "Bangorfest",
            description:
              "Rayakan musik, komunitas, dan energi bareng ribuan penggemar di panggung Bangorfest.",
            searchHref: "https://bangorfest.com/",
            searchAriaLabel: "Buka situs Bangorfest",
          },
        ]}
      />
      
      <Overview />
      <VisiMisi />
      <Achievements />
      <Values />
      <History />
    </main>
  )
}