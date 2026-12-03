import type { Metadata } from 'next'
import { ProjectFormPreview } from '@/components/admin/project-form-preview'
import { AdminShell } from '@/components/admin/admin-shell'
import { getAdminSection } from '@/lib/admin/sections'

export const metadata: Metadata = { title: 'ایجاد پروژه | مدیریت', robots: { index: false, follow: false } }

export default function CreateProjectPage() {
  const section = getAdminSection('projects')!
  return <AdminShell section={section}><ProjectFormPreview /></AdminShell>
}
