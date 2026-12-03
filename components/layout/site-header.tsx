import Link from 'next/link'
import { Bell, HandHeart, Settings, UserRound } from 'lucide-react'
import { MobileNavigation } from '@/components/layout/mobile-navigation'
import '@/app/projects/page'
const links = [
  { href: '/', label: 'خانه' },
  { href: '/projects', label: 'پروژه‌ها' },
  { href: '/opportunities', label: 'فراخوان‌ها' },
  { href: '/groups', label: 'گروه‌ها' },
  { href: '/map', label: 'نقشه' },
  { href: '/stories', label: 'داستان‌ها' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
  {href: '/signup', label :'ورود /ثبت نام' }
  
]

export function SiteHeader() {
 
  return (
    <header className="site-header border-b border-card/50 bg-muted text-secondary">
      <div className="container-site flex min-h-20 items-center justify-between gap-5 lg:min-h-24">
        <Link href="/" aria-label="هم‌وطن، صفحه اصلی" className="flex shrink-0 items-center gap-2">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground"><HandHeart size={27} strokeWidth={1.7} /></span>
          <span className="flex flex-col gap-1"><span className="text-2xl font-black leading-none">هم‌وطن</span><span className="text-xs font-bold tracking-[0.2em]" dir="ltr">HAMVATAN</span></span>
        </Link>
        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-5 xl:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className={`border-b-2 py-4 text-sm font-bold transition hover:text-primary ${link.href === '/' ? 'border-accent text-secondary' : 'border-transparent text-secondary'}`}>{link.label}</Link>)}
        </nav>
        <div className=" items-center gap-3 xl:flex">
          <Link href='/admin' className="flex min-h-10 hover:cursor-pointer items-center gap-2 rounded-full bg-secondary px-4 text-xs font-bold text-secondary-foreground" ><Settings size={16} /> پنل مدیریت</Link>
          {/* <span title="اعلان‌ها پس از راه‌اندازی فعال می‌شوند" className="px-2 text-secondary"><Bell size={22} aria-hidden="true" /><span className="sr-only">اعلان‌ها به‌زودی</span></span> */}
        
        </div>
        <div className="xl:hidden"><MobileNavigation links={links} /></div>
      </div>
    </header>
  )
}
