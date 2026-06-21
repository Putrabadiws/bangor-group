export type NewsCategorySlug = "general" | "branding"

export type NewsCategory = {
  id: number
  name: string
  slug: NewsCategorySlug
}

export type NewsAuthor = {
  id?: number
  name?: string
}

export type SeoMeta = {
  meta_title?: string
  meta_description?: string
  meta_keywords?: string[]
}

export type SocialMeta = {
  title?: string
  description?: string
  image?: string
}

export type PaginationMeta = {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export type PaginationLinks = {
  prev: string | null
  next: string | null
}

export type PaginatedResponse<T> = {
  data: T[]
  meta: PaginationMeta
  links: PaginationLinks
}

export type News = {
  id: number
  title: string
  slug: string
  excerpt: string
  featured_image: string
  alt_featured_image: string
  published_at: string
  display_author: string
  author?: NewsAuthor | null
  primary_category: NewsCategory
  tags?: string[]
}

export type NewsDetail = News & {
  content: string
  seo?: SeoMeta | null
  og?: SocialMeta | null
  twitter?: SocialMeta | null
  editor?: string | null
  is_ready_to_publish?: boolean
  reading_time?: number
}

export type CategoryNewsResponse = {
  data: {
    id: number
    name: string
    slug: NewsCategorySlug
    description?: string | null
  }
  blogs: PaginatedResponse<News>
}
