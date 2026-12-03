import Link from 'next/link'
import { ArrowLeft, Database, LockKeyhole, ServerOff } from 'lucide-react'
import { adminSections, type AdminSection } from '@/lib/admin/sections'
import { SectionWorkspace } from '@/components/admin/section-workspace'

export function AdminContent({ section }: { section: AdminSection }) {
  if (section.slug !== 'dashboard') {
  const { icon, ...safeSection } = section

  return <SectionWorkspace section={safeSection} />
}
  const overview = true
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4"><div className="flex flex-col gap-2"><span className="text-sm font-bold text-primary">فضای مدیریت هم‌وطن</span><h1 className="text-balance text-2xl font-black md:text-3xl">{section.title}</h1><p className="text-sm leading-7 text-muted-foreground">{section.description}</p></div><span className="rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-muted-foreground">پیش‌نمایش ساختار</span></div>
      {/* <section aria-labelledby="notice-title" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-start md:p-7"><span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-primary"><LockKeyhole size={22} /></span><div className="flex flex-col gap-2"><h2 id="notice-title" className="font-black">اتصال و احراز هویت هنوز راه‌اندازی نشده‌اند</h2><p className="max-w-3xl text-sm leading-7 text-muted-foreground">این صفحه فقط ساختار پنل را نمایش می‌دهد. داده‌ای بارگذاری نمی‌شود و تمام APIهای مدیریتی تا پیاده‌سازی احراز هویت، مجوزها و اتصال دیتابیس غیرفعال هستند. از این نسخه برای داده واقعی استفاده نکنید.</p></div></section> */}
      {overview ? <>
        <div className="grid gap-4 md:grid-cols-2"><section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"><Database className="text-primary" size={24} /><h2 className="font-black">داده‌های سامانه</h2><p className="text-sm leading-7 text-muted-foreground">آمار نیازها، پروژه‌ها و داوطلبان پس از اتصال پایگاه داده و کنترل دسترسی نمایش داده می‌شوند.</p></section><section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"><ServerOff className="text-primary" size={24} /><h2 className="font-black">سرویس‌های مدیریتی</h2><p className="text-sm leading-7 text-muted-foreground">درخواست‌های API در وضعیت فعلی پاسخ عدم دسترسی سرویس دریافت می‌کنند؛ هیچ عملیاتی انجام نمی‌شود.</p></section></div>
        <section className="flex flex-col gap-5"><div className="flex flex-col gap-2"><h2 className="text-lg font-black">بخش‌های مدیریت</h2><p className="text-sm leading-7 text-muted-foreground">ساختار بخش‌های اصلی پنل را مرور کنید.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{adminSections.filter((item) => ['needs', 'projects', 'opportunities', 'applications', 'homepage', 'reports'].includes(item.slug)).map((item) => { const ItemIcon = item.icon; return <Link key={item.slug} href={`/admin/${item.slug}`} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-primary"><ItemIcon size={20} /></span><span className="flex min-w-0 flex-1 flex-col gap-1"><span className="font-bold">{item.title}</span><span className="text-xs leading-6 text-muted-foreground">{item.description}</span></span><ArrowLeft size={18} className="shrink-0 text-muted-foreground" /></Link> })}</div></section>
      </> : null}
    </>
  )
}
