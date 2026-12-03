
'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Search,
  MapPin,
  CalendarDays,
  FolderOpen,
  Loader2,
} from 'lucide-react'

type SearchResult = {
  id: string
  title: string
  description: string
  category: string
  province?: string | null
  city?: string | null
  skill?: string
  type?: string
  createdAt: string
}

type SearchResponse = {
  query: string
  total: number
  counts: {
    needs: number
    projects: number
    opportunities: number
  }
  results: SearchResult[]
}

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''

  const [data, setData] = useState<SearchResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function search() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { cache: 'no-store' }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || 'جست‌وجو انجام نشد.')
        }

        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'مشکلی در جست‌وجو پیش آمد.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    if (query.trim()) {
      search()
    } else {
      setData(null)
      setLoading(false)
    }

    return () => {
      cancelled = true
    }
  }, [query])

  const categories = [
    {
      name: 'نیازهای مردمی',
      value: 'نیاز مردمی',
      count: data?.counts.needs ?? 0,
    },
    {
      name: 'پروژه‌ها',
      value: 'پروژه',
      count: data?.counts.projects ?? 0,
    },
    {
      name: 'فرصت‌های همکاری',
      value: 'فرصت همکاری',
      count: data?.counts.opportunities ?? 0,
    },
  ]

  return (
    <main className="container-site min-h-screen py-10" dir="rtl">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-black sm:text-3xl">
            نتایج جست‌وجو
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            نتایج مرتبط با عبارت «{query}»
          </p>
        </div>

        <form action="/search" method="GET" className="mb-8 flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border bg-card px-4">
            <Search size={19} className="text-muted-foreground" />

            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="چه چیزی جست‌وجو می‌کنید؟"
              className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none"
              required
              maxLength={100}
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-primary px-6 font-bold text-primary-foreground"
          >
            جست‌وجو
          </button>
        </form>

        {loading && (
          <div className="flex items-center justify-center gap-3 py-20 text-muted-foreground">
            <Loader2 className="animate-spin" size={22} />
            در حال جست‌وجو...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center text-sm">
            {error}
          </div>
        )}

        {!loading && !error && !query.trim() && (
          <div className="rounded-2xl border bg-card p-10 text-center">
            لطفاً عبارت موردنظر خود را جست‌وجو کنید.
          </div>
        )}

        {!loading && !error && data && (
          <>
            <div className="mb-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <div
                  key={category.value}
                  className="rounded-xl border bg-card px-4 py-3 text-sm"
                >
                  <span className="font-bold">
                    {category.name}
                  </span>

                  <span className="mr-2 text-muted-foreground">
                    ({category.count})
                  </span>
                </div>
              ))}
            </div>

            <p className="mb-5 text-sm text-muted-foreground">
              {data.total} نتیجه پیدا شد
            </p>

            {data.results.length === 0 ? (
              <div className="rounded-2xl border bg-card px-6 py-16 text-center">
                <FolderOpen
                  size={42}
                  className="mx-auto mb-4 text-muted-foreground"
                />

                <h2 className="font-bold">
                  نتیجه‌ای پیدا نشد
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  عبارت دیگری را امتحان کنید.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {data.results.map((item) => (
                  <article
                    key={`${item.category}-${item.id}`}
                    className="rounded-2xl border bg-card p-5 transition hover:border-primary/40"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        {item.category}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <CalendarDays size={14} />

                        {new Date(item.createdAt).toLocaleDateString('fa-IR')}
                      </span>
                    </div>

                    <h2 className="text-lg font-black">
                      {item.title}
                    </h2>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    {(item.province || item.city) && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin size={15} />

                        {[item.province, item.city]
                          .filter(Boolean)
                          .join('، ')}
                      </div>
                    )}

                    {item.skill && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        مهارت موردنیاز: {item.skill}
                      </p>
                    )}

                    {item.type && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        نوع فرصت: {item.type}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main
          className="container-site min-h-screen py-20 text-center"
          dir="rtl"
        >
          در حال آماده‌سازی صفحه جست‌وجو...
        </main>
      }
    >
      <SearchContent />
    </Suspense>
  )
}