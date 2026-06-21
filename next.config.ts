import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    /** Hanya impor ikon lucide yang dipakai navbar — memperkecil parse JS di production. */
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    qualities: [75, 82],
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" },
      { protocol: "https", hostname: "api.burgerbangorindonesia.id", pathname: "/**" },
    ],
  },
  /** Preload LCP image lewat header respons dokumen (About Us) — discoverable saat TTFB. */
  async headers() {
    return [
      {
        source: "/about-us",
        headers: [
          {
            key: "Link",
            value:
              '</image/HERO/HERO.webp>; rel=preload; as=image; type=image/webp',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
