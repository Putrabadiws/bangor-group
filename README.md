# Bangor Group Indonesia

Website corporate Bangor Group berbasis Next.js App Router, dengan konten company profile, berita, career, community, collaboration, dan pencarian outlet.

## Ringkasan Arsitektur

- **Framework**: Next.js `16` (App Router), React `19`, TypeScript strict mode.
- **Styling**: Tailwind CSS v4 + utility class kustom di `app/globals.css`.
- **Rendering**: kombinasi Server Components, Client Components, dan Route Handlers (`app/api/*`).
- **Data source**: hybrid:
  - **Live API** untuk Career, News, Outlet.
  - **Static fallback** untuk Career (`lib/jobs-data.ts`) dan konten Community (`lib/community-program-template.ts`).
- **App shell global**: `app/layout.tsx` memuat `Navbar`, `PageTransition`, `Footer`.

## Struktur Proyek (Aktif)

bangor-group/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/page.tsx                      # redirect -> /
│   ├── brands/page.tsx
│   ├── collaboration/page.tsx
│   ├── community/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── career/
│   │   ├── page.tsx
│   │   ├── list/page.tsx                   # listing lowongan (aktif)
│   │   ├── list/[slug]/page.tsx            # detail lowongan (aktif)
│   │   ├── list/[slug]/apply/page.tsx      # apply (aktif)
│   │   └── jobs/*                          # legacy redirect ke /career/list
│   ├── news/
│   │   ├── page.tsx
│   │   ├── [slug]/page.tsx
│   │   └── category/[category]/page.tsx
│   ├── outlet/
│   │   ├── page.tsx
│   │   └── outlets-client.tsx
│   ├── stores/page.tsx                     # redirect -> /outlet
│   └── api/
│       ├── outlets/route.ts
│       ├── outlets/filter-options/route.ts
│       ├── outlets/nearby/route.ts
│       └── career/apply/[jobId]/route.ts
├── components/
│   ├── about/
│   ├── brands/
│   ├── career/
│   ├── collaboration/
│   ├── community/
│   ├── news/
│   ├── outlets/
│   ├── navbar-v2.tsx
│   ├── footer.tsx
│   └── page-transition.tsx
├── lib/
│   ├── api/                                # adaptor API eksternal
│   ├── types/
│   ├── utils/
│   ├── config/
│   ├── jobs-data.ts                        # fallback static career
│   └── community-program-template.ts       # konten community per slug
└── public/                                 # aset gambar/video statis
```

## Peta Route

### Route utama

- `/` Home (hero slider + section about)
- `/brands`
- `/collaboration`
- `/community`
- `/community/[slug]`
- `/career`
- `/career/list`
- `/career/list/[slug]`
- `/career/list/[slug]/apply`
- `/news`
- `/news/[slug]`
- `/news/category/[category]` (`general`, `branding`)
- `/outlet`

### Route legacy (redirect)

- `/about` -> `/`
- `/stores` -> `/outlet`
- `/career/jobs` -> `/career/list`
- `/career/jobs/[id]` -> `/career/list/[id]`
- `/career/jobs/[id]/apply` -> `/career/list/[id]/apply`

## Arsitektur Pemanggilan Data

### 1) Career

- UI `app/career/list/*` memanggil service `lib/api/career-jobs.ts`.
- Service mencoba **HR Portal API** lebih dulu.
- Jika API gagal/tidak tersedia, otomatis fallback ke static data `lib/jobs-data.ts`.
- Submit form apply dari `components/career/apply-form.tsx` ke internal endpoint:
  - `POST /api/career/apply/[jobId]`
- Route handler akan:
  - resolve slug -> numeric job id,
  - meneruskan multipart form-data ke endpoint HR Portal apply.

### 2) News

- Semua halaman news (`/news`, `/news/[slug]`, `/news/category/[category]`) memakai `lib/api/news.ts`.
- Data diambil live dari API blog per `site slug`.
- Tidak ada fallback static untuk news di implementasi aktif saat ini.

### 3) Outlet

- Halaman client `app/outlet/outlets-client.tsx` memakai `lib/api/outlets.ts`.
- Di browser, request diarahkan ke proxy internal:
  - `/api/outlets`
  - `/api/outlets/filter-options`
  - `/api/outlets/nearby`
- Route handler internal meneruskan request ke upstream stores API (`forwardStoresRequest`) untuk menghindari isu CORS.

### 4) Community

- List program di `/community` dan detail `/community/[slug]` berbasis data static `lib/community-program-template.ts`.
- `generateStaticParams()` dipakai untuk prebuild slug komunitas yang sudah didefinisikan.

## API Matrix (Sesuai Kode Saat Ini)

### External API: HR Portal (Career)

Base default: `https://portalhr.burgerbangorindonesia.xyz/api/v1`

- `GET /jobs`
- `GET /jobs/{slug}`
- `POST /jobs/{numericId}/apply` (multipart form-data)
- `GET /type`
- `GET /location`
- `GET /experience`
- `GET /education`

Referensi kontrak: [HR Portal API v1.1](https://band-cast-288.notion.site/HR-Portal-API-Update-v1-1-2cdf2d9f582780748cb4d1c463b56787)

### External API: Bangor Public API (News & Outlet)

Base default: `https://api.burgerbangorindonesia.id/api/v1`

- News:
  - `GET /sites/{slug}/blogs`
  - `GET /sites/{slug}/blogs/{slug}`
  - `GET /sites/{slug}/blog-categories/{category}`
- Outlet:
  - `GET /sites/{slug}/stores`
  - `GET /sites/{slug}/stores/filter-options`
  - `GET /sites/{slug}/stores/nearby`

### Internal API (Route Handlers Next.js)

- `GET /api/outlets`
- `GET /api/outlets/filter-options`
- `GET /api/outlets/nearby`
- `POST /api/career/apply/[jobId]`

## Environment Variables

| Variable | Fungsi |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base URL publik untuk metadata/OG image |
| `SITE_SLUG` | Site slug default (`burger-bangor`) untuk news/outlet server side |
| `NEXT_PUBLIC_SITE_SLUG` | Site slug untuk kebutuhan client side outlet |
| `NEWS_API_BASE_URL` | Override base API utama (news/outlet) |
| `NEXT_PUBLIC_API_BASE_URL` | Fallback base API utama |
| `OUTLET_API_BASE_URL` | Override khusus upstream outlet API |
| `NEXT_PUBLIC_OUTLET_API_BASE_URL` | Override outlet API (exposed ke client bila perlu) |
| `CAREER_API_BASE_URL` | Override base HR Portal API |
| `NEXT_PUBLIC_CAREER_API_BASE_URL` | Fallback override HR API |

## Data Contract Internal (Lib)

- `lib/api/career-jobs.ts`
  - Normalisasi bentuk respons API jobs yang bervariasi.
  - Mapping field API -> tipe internal `Job`.
  - Ambil `similar_jobs` untuk detail lowongan.
- `lib/api/news.ts`
  - Fetch berita, artikel, kategori, sitemap.
- `lib/api/outlets.ts`
  - Query builder filter outlet + normalisasi filter options.
  - Auto-switch browser proxy vs server direct request.
- `lib/community-program-template.ts`
  - Sumber konten program community (hero, description, highlight, contact).

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Akses lokal: `http://localhost:3000`

Build production:

```bash
npm run build
npm run start
```

Lint:

```bash
npm run lint
```

## Catatan Implementasi

- `next.config.ts` mengizinkan remote image dari `placehold.co` dan `api.burgerbangorindonesia.id`.
- Alias path TypeScript: `@/*` -> root project (`tsconfig.json`).
- Form apply career sudah terhubung ke route internal dan forward ke HR Portal, namun tetap bergantung pada konfigurasi env API di environment deployment.
