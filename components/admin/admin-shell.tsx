import Link from 'next/link'
import { ArrowUpLeft, HandHeart, LockKeyhole, Menu } from 'lucide-react'
import { adminSections, type AdminSection } from '@/lib/admin/sections'

const groups: { id: AdminSection['group']; label: string }[] = [
  { id: 'overview', label: 'نمای کلی' },
  { id: 'operations', label: 'مدیریت عملیات' },
  { id: 'content', label: 'مدیریت محتوا' },
  { id: 'system', label: 'سامانه' },
]

function Navigation({ current }: { current: string }) {
  return (
    <nav aria-label="ناوبری مدیریت" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.id} className="flex flex-col gap-2">
          <span className="px-3 text-xs font-bold text-muted-foreground">{group.label}</span>
          {adminSections.filter((section) => section.group === group.id).map((section) => {
            const Icon = section.icon
            const active = section.slug === current
            return <Link key={section.slug} href={`/admin/${section.slug}`} aria-current={active ? 'page' : undefined} className={`flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-bold transition-colors ${active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}><Icon size={18} aria-hidden="true" />{section.title}</Link>
          })}
        </div>
      ))}
    </nav>
  )
}

export function AdminShell({ section, children }: { section: AdminSection; children: React.ReactNode }) {
  return (
    <div data-admin-shell className="min-h-screen bg-background text-foreground lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-l border-border bg-card lg:flex">
        <div className="flex items-center gap-3 border-b border-border px-6 py-7"><span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><HandHeart size={24} /></span><div className="flex flex-col gap-1"><span className="text-lg font-black">هم‌وطن</span><span className="text-xs text-muted-foreground">پنل مدیریت</span></div></div>
        <div className="flex-1 px-4 py-6"><Navigation current={section.slug} /></div>
        <Link href="/" className="m-4 flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-muted-foreground hover:text-primary">بازگشت به سایت <ArrowUpLeft size={16} /></Link>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border bg-card px-5 md:px-8">
          <div className="flex items-center gap-3"><HandHeart className="text-primary lg:hidden" size={23} /><div className="flex flex-col gap-1"><span className="text-xs text-muted-foreground">پنل مدیریت / {section.title}</span><span className="font-black">هم‌وطن</span></div></div>
        
        </header>
        <details className="border-b border-border bg-card lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-4 text-sm font-bold"><Menu size={19} /> منوی مدیریت</summary>
          <div className="max-h-96 overflow-y-auto px-5 pb-5"><Navigation current={section.slug} /></div>
        </details>
        <main id="main-content" className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  )
}
