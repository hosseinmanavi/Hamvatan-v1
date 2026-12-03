
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  FolderKanban,
  CalendarDays,
  Megaphone,
  MapPin,
  Sparkles,
} from 'lucide-react'
import MyMap from '@/components/public/mapbox'
import { prisma } from '@/lib/prisma'

export async function ExploreSections() {
  const [projects, opportunities] = await Promise.all([
    prisma.project.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
    prisma.opportunity.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
  ])

  const hasContent = projects.length > 0 || opportunities.length > 0

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)

  return (
    <section className="container-site py-10 md:py-14">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">

        {/* بخش پروژه‌ها و فراخوان‌ها */}
        <article className="overflow-y-scroll h-64 rounded-3xl border border-border bg-card shadow-sm">

       
            <div className="flex  flex-col gap-4 border-b border-border bg-gradient-to-l from-primary/10 via-card to-card p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div className="flex  items-center gap-3   ">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FolderKanban size={25} />
                </div>

                <div>
                  <h2 className="text-lg font-black text-secondary md:text-xl">
                    آخرین پروژه‌ها و فراخوان‌ها
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    فرصت‌هایی برای مشارکت و ساختن آینده‌ای بهتر
                  </p>
                </div>
              </div>

              <Link
                href="/opportunities"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
              >
                مشاهده همه
                <ArrowLeft size={16} />
              </Link>
            </div>
          

          <div className="flex flex-col gap-4 p-4 md:p-5">

            {!hasContent ? (
              <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-10 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Sparkles size={30} />
                </div>

                <p className="font-black text-secondary">
                  هنوز پروژه یا فراخوانی منتشر نشده است
                </p>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  به‌زودی فرصت‌های جدید برای مشارکت شما در این بخش قرار می‌گیرند.
                </p>
              </div>
            ) : (
              <>
                {/* فراخوان‌ها */}
                {opportunities.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col gap-4 rounded-2xl border border-border bg-background p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-1 flex-col text-right">

                      <div className="mb-3 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700">
                          <Megaphone size={14} />
                          فراخوان
                        </span>

                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CalendarDays size={13} />
                          {formatDate(item.createdAt)}
                        </span>
                      </div>

                      <h3 className="text-base font-black leading-7 text-secondary transition group-hover:text-primary md:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>

                      <Link
                        href="/opportunities"
                        className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
                      >
                        مشاهده جزئیات
                        <ArrowLeft size={15} />
                      </Link>
                    </div>

                    <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-3 sm:h-28 sm:w-36 md:h-32 md:w-40">
                      <Image
                        src="/iran%20be%20tavan%20mardom%202.png"
                        alt="لوگوی ایران به توان مردم"
                        width={360}
                        height={280}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}

                {/* پروژه‌ها */}
                {projects.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col gap-4 rounded-2xl border border-border bg-background p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-1 flex-col text-right">

                      <div className="mb-3 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700">
                          <FolderKanban size={14} />
                          پروژه
                        </span>

                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CalendarDays size={13} />
                          {formatDate(item.createdAt)}
                        </span>
                      </div>

                      <h3 className="text-base font-black leading-7 text-secondary transition group-hover:text-primary md:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>

                      <span className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-primary">
                        <MapPin size={15} />
                        {item.province}، {item.city}
                      </span>
                    </div>

                    <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-3 sm:h-28 sm:w-36 md:h-32 md:w-40">
                      <Image
                        src="/iran%20be%20tavan%20mardom%202.png"
                        alt="لوگوی ایران به توان مردم"
                        width={360}
                        height={280}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </article>

        {/* نقشه */}
        <article className="map-preview flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MapPin size={25} />
            </div>

            <div>
              <h2 className="text-lg font-black text-secondary md:text-xl">
                نقشه پروژه‌ها و نیازها
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                فعالیت‌های مردمی را روی نقشه دنبال کنید
              </p>
            </div>
          </div>

          <div className="min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-border bg-background">
            <MyMap />
          </div>
        </article>

      </div>
    </section>
  )
}
