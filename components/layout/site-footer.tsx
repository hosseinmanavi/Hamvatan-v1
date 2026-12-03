import Link from 'next/link'
import { HandHeart, ArrowUpLeft } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-site flex flex-col gap-12 py-14 md:flex-row md:items-start md:justify-between md:py-20">
        <div className="flex max-w-sm flex-col gap-5">
          <Link href="/" className="flex items-center gap-3 text-2xl font-black"><span className="flex size-12 items-center justify-center rounded-2xl border border-secondary-foreground/30"><HandHeart size={26} /></span> هم‌وطن<span className="text-accent">.</span></Link>
          <p className="text-sm leading-8 text-secondary-foreground/75">کنار هم، برای آبادانی ایران. بستری برای همراهی مردم، گروه‌های محلی و متخصصان در پاسخ به نیازهای واقعی.</p>
          <Link href="/about" className="inline-flex items-center gap-2 self-start text-sm font-bold text-secondary-foreground">بیشتر درباره ما <ArrowUpLeft size={16} /></Link>
        </div>
        <div className="flex flex-wrap gap-12 sm:gap-20">
          <div className="flex flex-col gap-4 text-sm"><strong className="mb-2">هم‌وطن</strong><Link href="/about" className="text-secondary-foreground/75 hover:text-secondary-foreground">درباره ما</Link><Link href="/contact" className="text-secondary-foreground/75 hover:text-secondary-foreground">ارتباط با ما</Link><Link href="/stories" className="text-secondary-foreground/75 hover:text-secondary-foreground">روایت‌ها</Link></div>
          <div className="flex flex-col gap-4 text-sm"><strong className="mb-2">همراه شوید</strong><Link href="/projects" className="text-secondary-foreground/75 hover:text-secondary-foreground">پروژه‌ها</Link><Link href="/opportunities" className="text-secondary-foreground/75 hover:text-secondary-foreground">فراخوان‌ها</Link><Link href="/groups" className="text-secondary-foreground/75 hover:text-secondary-foreground">گروه‌های مردمی</Link></div>
          <div className="flex flex-col gap-4 text-sm"><strong className="mb-2">اطلاعات</strong><Link href="/privacy" className="text-secondary-foreground/75 hover:text-secondary-foreground">حریم خصوصی</Link><Link href="/terms" className="text-secondary-foreground/75 hover:text-secondary-foreground">شرایط استفاده</Link></div>
        </div>
      </div>
      <div className="container-site flex flex-wrap items-center justify-between gap-3 border-t border-secondary-foreground/20 py-6 text-sm text-secondary-foreground/70"><span>هم‌وطن؛ از یک نیاز، تا یک تغییر.</span><span dir="ltr">HAMVATAN · Together for Iran</span></div>
    </footer>
  )
}
