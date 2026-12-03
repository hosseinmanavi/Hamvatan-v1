import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AdminContent } from '@/components/admin/admin-content'
import { AdminShell } from '@/components/admin/admin-shell'
import { adminSections, getAdminSection } from '@/lib/admin/sections'

export function generateStaticParams() {
  return adminSections.map(({ slug }) => ({ section: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  const item = getAdminSection(section)
  return { title: item ? `${item.title} | مدیریت` : 'صفحه پیدا نشد', robots: { index: false, follow: false } }
}

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const item = getAdminSection(section)
  if (!item) notFound()
  return <AdminShell section={item}><AdminContent section={item} /></AdminShell>
}
