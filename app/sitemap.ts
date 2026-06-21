import type { MetadataRoute } from "next"
import { getNews } from "@/lib/api/news"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bangorgroup.com"

const routes = [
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
] as const

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }))

  const categoryEntries: MetadataRoute.Sitemap = (["general", "branding"] as const).map(
    (slug) => ({
      url: `${siteUrl}/news/category/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    })
  )

  let articleEntries: MetadataRoute.Sitemap = []
  try {
    let page = 1
    let lastPage = 1
    do {
      const res = await getNews({ page, limit: 100 })
      articleEntries = articleEntries.concat(
        res.data.map((item) => ({
          url: `${siteUrl}/news/${item.slug}`,
          lastModified: new Date(item.published_at),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        }))
      )
      lastPage = res.meta.last_page
      page++
    } while (page <= lastPage)
  } catch {
    // API unavailable: still emit static + category URLs
  }

  return [...staticEntries, ...categoryEntries, ...articleEntries]
}
