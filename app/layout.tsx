import type { Metadata, Viewport } from 'next'
import { Vazirmatn } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import './globals.css'

const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazirmatn' })

export const metadata: Metadata = {
  title: { default: 'هم‌وطن | کنار هم، برای آبادانی ایران', template: '%s | هم‌وطن' },
  description: 'هم‌وطن، بستری برای شناسایی نیازهای محلی و همراهی مردم در مسیر تبدیل آن‌ها به پروژه‌های اجرایی.',
}

export const viewport: Viewport = { themeColor: '#0c2748' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">رفتن به محتوای اصلی</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
