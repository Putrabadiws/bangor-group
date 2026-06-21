import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar-v2";
import Footer from "@/components/footer";
import PageTransition from "@/components/page-transition";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bangorgroup.com"

export const metadata: Metadata = {
  title: {
    default: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
    template: "%s | Bangor Group Indonesia",
  },
  description:
    "Melalui kolaborasi, pertumbuhan, dan budaya excellence, Bangor mendukung perjalanan intern menuju pemimpin masa depan.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
    description:
      "Melalui kolaborasi, pertumbuhan, dan budaya excellence, Bangor mendukung perjalanan intern menuju pemimpin masa depan.",
    url: siteUrl,
    siteName: "Bangor Group Indonesia",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bangor Group Indonesia | Brand F&B & Franchise Burger Terbaik",
    description:
      "Melalui kolaborasi, pertumbuhan, dan budaya excellence, Bangor mendukung perjalanan intern menuju pemimpin masa depan.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Font kritis untuk LCP / heading hero — mulai unduh paralel dengan CSS */}
        <link
          rel="preload"
          href="/fonts/futura/futura-pt-cond-heavy.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/helvetica-neue/HelveticaNeueRoman.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased bg-white">
        <Navbar />

        {/* TRANSITION DIPASANG DI SINI */}
        <main className="min-h-[60vh] pt-0">
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer />
      </body>
    </html>
  );
}