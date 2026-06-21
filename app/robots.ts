import type { MetadataRoute } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bangorgroup.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/about-us",
        "/brands",
        "/collaboration",
        "/community",
        "/career",
        "/career/list",
        "/career/jobs",
        "/news",
        "/contact",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
