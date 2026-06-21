import type { Metadata } from "next"
import ContactMarketing from "@/components/contact/ContactMarketing"
import "./contact-marketing.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bangorgroup.com"
const ogImage = `${siteUrl}/images/logo/brand_primary.webp`

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi Bangor Group Indonesia untuk pertanyaan seputar kemitraan, layanan pelanggan, media, atau karier. Kami siap membantu Sobat Bangor!",
  openGraph: {
    title: "Hubungi Kami | Bangor Group Indonesia",
    description:
      "Hubungi Bangor Group Indonesia untuk pertanyaan seputar kemitraan, layanan pelanggan, media, atau karier.",
    images: [{ url: ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hubungi Kami | Bangor Group Indonesia",
    description:
      "Hubungi Bangor Group Indonesia untuk pertanyaan seputar kemitraan, layanan pelanggan, media, atau karier.",
    images: [ogImage],
  },
}

export default function ContactPage() {
  return <ContactMarketing />
}
