
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { prisma } from '@/lib/prisma'



export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const typeLabels: Record<string, string> = {
  EVENT: 'رویداد و برنامه',
  VOLUNTEER: 'جذب داوطلب',
  SKILL: 'مهارت تخصصی',
  DONATION: 'کمک و حمایت',
  PUBLIC: 'مشارکت عمومی',
}

function formatDate(date: Date | null) {
  if (!date) return null

  return new Intl.DateTimeFormat('fa-IR', {
    dateStyle: 'medium',
  }).format(date)
}

export default async function OpportunitiesPage() {
  const opportunities = await prisma.opportunity.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main id="main-content">
      <section className="border-b border-border bg-card">
        <div className="container-site flex flex-col gap-6 py-14 md:py-20">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowRight size={16} />
            صفحه اصلی
          </Link>

          <span className="section-eyebrow">
            مهارت شما، گره‌گشای یک نیاز
          </span>

          <h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">
            فراخوان‌های تخصصی
            <span className="text-primary">.</span>
          </h1>

          <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">
            اینجا می‌توانید فرصت‌های مشارکت، فعالیت‌های داوطلبانه و
            فراخوان‌های تخصصی را مشاهده کنید.
          </p>
        </div>
      </section>

      <section className="container-site py-10 md:py-14">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-xl font-black text-secondary">
            فرصت‌های منتشرشده
          </h2>

          <span className="text-sm text-muted-foreground">
            {opportunities.length} فراخوان
          </span>
        </div>

        {opportunities.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-14 text-center">
            <h3 className="font-black text-secondary">
              در حال حاضر فراخوان فعالی وجود ندارد
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              به‌زودی فرصت‌های جدید در این صفحه منتشر خواهند شد.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              بازگشت به صفحه اصلی
              <ArrowLeft size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
              >

                <span className="w-fit rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {typeLabels[item.type] || 'فراخوان'}
                </span>
                <div>
                  <h3 className="mt-4 text-lg font-black text-secondary">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 whitespace-pre-line text-sm leading-8 text-muted-foreground">
                    {item.description}
                  </p>

                </div>

                {(item.province || item.city) && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    {[item.province, item.city].filter(Boolean).join('، ')}
                  </div>
                )}

                {item.deadline && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays size={16} />
                    مهلت: {formatDate(item.deadline)}
                  </div>
                )}

                <div className="mt-5 border-t border-border pt-4">
                  <span className="text-xs font-bold text-primary">
                    فراخوان منتشرشده
                  </span>
                </div>
                    
                               
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
