import { apiFetch, getApiBaseUrl } from "@/lib/api/client"
import type {
  CategoryNewsResponse,
  News,
  NewsCategorySlug,
  NewsDetail,
  PaginatedResponse,
} from "@/lib/types/news"

const SITE_SLUG = process.env.SITE_SLUG ?? "bangor-group"
void getApiBaseUrl()

export async function getNews(params?: { page?: number; limit?: number }) {
  const search = new URLSearchParams()
  if (params?.page) search.set("page", String(params.page))
  if (params?.limit) search.set("limit", String(params.limit))
  const qs = search.toString()
  return apiFetch<PaginatedResponse<News>>(
    `/sites/${SITE_SLUG}/blogs${qs ? `?${qs}` : ""}`,
    { cache: "no-store" }
  )
}

export async function getNewsFeatured(limit = 1) {
  return apiFetch<PaginatedResponse<News>>(
    `/sites/${SITE_SLUG}/blogs?limit=${limit}`,
    { cache: "no-store" }
  )
}

export async function getNewsByCategory(category: string, limit = 3) {
  return apiFetch<PaginatedResponse<News>>(
    `/sites/${SITE_SLUG}/blogs?category=${category}&limit=${limit}`,
    { cache: "no-store" }
  )
}

export async function getNewsByCategoryAll(category: string, page = 1) {
  return apiFetch<CategoryNewsResponse>(
    `/sites/${SITE_SLUG}/blog-categories/${category}?page=${page}`,
    { cache: "no-store" }
  )
}

export async function getNewsBySlug(slug: string) {
  return apiFetch<NewsDetail>(`/sites/${SITE_SLUG}/blogs/${slug}`, {
    cache: "no-store",
  })
}

export async function getNewsSitemap() {
  return apiFetch<PaginatedResponse<News>>(`/sites/${SITE_SLUG}/blogs?limit=100`, {
    cache: "no-store",
  })
}

export async function getNewsCategoriesSitemap() {
  return Promise.all(
    (["general", "branding"] as NewsCategorySlug[]).map((category) =>
      apiFetch<CategoryNewsResponse>(`/sites/${SITE_SLUG}/blog-categories/${category}`, {
        cache: "no-store",
      })
    )
  )
}
