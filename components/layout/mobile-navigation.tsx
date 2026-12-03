'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'
import { useRef } from 'react'

export function MobileNavigation({ links }: { links: { href: string; label: string }[] }) {
  const menuRef = useRef<HTMLDetailsElement>(null)
  return (
    <details ref={menuRef} className="mobile-menu relative xl:hidden">
      <summary aria-label="باز کردن منوی ناوبری" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-border"><Menu size={22} /></summary>
      <nav aria-label="ناوبری موبایل" className="absolute left-0 top-14 z-20 flex w-56 flex-col gap-1 rounded-xl border border-border bg-card p-3 text-card-foreground shadow-xl">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => { if (menuRef.current) menuRef.current.open = false }} className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-muted">{link.label}</Link>)}
        
      </nav>
    </details>
  )
}
