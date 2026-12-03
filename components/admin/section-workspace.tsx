
'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  Database,
  Plus,
  Search,
  Trash2,
  Pencil,
  HandHeart,
  Loader2,
  Save,
  X,
  CheckCircle2,
} from 'lucide-react'

import { sectionDetails } from '@/lib/admin/section-details'
import { NeedForm } from '@/components/admin/NeedForm'
import type { AdminSection } from '@/lib/admin/sections'

type SafeAdminSection = Omit<AdminSection, 'icon'>

type CooperationRequest = {
  id: string
  fullName: string
  phone: string
  email: string | null
  cooperationType: string
  skills: string | null
  province: string | null
  city: string | null
  description: string
  status: string
  adminNote: string | null
  createdAt: string
  updatedAt: string
}

type Activity = {
  id: string
  title: string
  description: string
  province: string
  city: string
  neighborhood: string | null
  skill: string
  status: string
  createdAt: string
}

type NeedOption = {
  id: string
  title: string
  province: string
  city: string
}

type Opportunity = {
  id: string
  title: string
  description: string
  type: string
  province: string | null
  city: string | null
  capacity: number
  registeredCount: number
  deadline: string | null
  status: string
  createdAt: string
  updatedAt: string
}

type Project = {
  id: string
  title: string
  description: string
  province: string
  city: string
  activityId: string | null
  status: string
  createdAt: string
  updatedAt: string
  activity: {
    id: string
    title: string
    province: string
    city: string
  } | null
}

const emptyProjectForm = {
  title: '',
  description: '',
  province: '',
  city: '',
  activityId: '',
}

const emptyOpportunityForm = {
  title: '',
  description: '',
  type: 'VOLUNTEER',
  province: '',
  city: '',
  capacity: '0',
  deadline: '',
}

export function SectionWorkspace({
  section,
}: {
  section: SafeAdminSection
}) {
  const details = sectionDetails[section.slug]

  // درخواست‌های همکاری
  const [cooperationRequests, setCooperationRequests] =
    useState<CooperationRequest[]>([])

  const [selectedCooperationRequest, setSelectedCooperationRequest] =
    useState<CooperationRequest | null>(null)

  const [cooperationAdminNote, setCooperationAdminNote] = useState('')
  const [savingCooperationRequest, setSavingCooperationRequest] =
    useState(false)

  // نیازها، پروژه‌ها و فراخوان‌ها
  const [activities, setActivities] = useState<Activity[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [needs, setNeeds] = useState<NeedOption[]>([])
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])

  const [editingOpportunity, setEditingOpportunity] =
    useState<string | null>(null)

  const [opportunityForm, setOpportunityForm] =
    useState(emptyOpportunityForm)

  const [savingOpportunity, setSavingOpportunity] = useState(false)
  const [opportunityMessage, setOpportunityMessage] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  const [editingActivity, setEditingActivity] =
    useState<Activity | null>(null)

  const [editingProject, setEditingProject] =
    useState<string | null>(null)

  const [projectForm, setProjectForm] = useState(emptyProjectForm)
  const [savingProject, setSavingProject] = useState(false)
  const [projectMessage, setProjectMessage] = useState('')

  // دریافت نیازها
  const loadActivities = useCallback(async () => {
    if (section.slug !== 'needs') return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/needs', {
        cache: 'no-store',
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'دریافت اطلاعات ناموفق بود.')
      }

      setActivities(result.data || [])
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در دریافت اطلاعات'
      )
    } finally {
      setLoading(false)
    }
  }, [section.slug])

  // دریافت درخواست‌های همکاری
  const loadCooperationRequests = useCallback(async () => {
    if (section.slug !== 'cooperation-requests') return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/cooperation-requests', {
        cache: 'no-store',
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'دریافت درخواست‌های همکاری ناموفق بود.'
        )
      }

      setCooperationRequests(result.data || [])
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'خطا در دریافت درخواست‌های همکاری'
      )
    } finally {
      setLoading(false)
    }
  }, [section.slug])

  // دریافت پروژه‌ها
  const loadProjects = useCallback(async () => {
    if (section.slug !== 'projects') return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/projects', {
        cache: 'no-store',
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'دریافت پروژه‌ها ناموفق بود.')
      }

      setProjects(result.data || [])
      setNeeds(result.needs || [])
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در دریافت پروژه‌ها'
      )
    } finally {
      setLoading(false)
    }
  }, [section.slug])

  // دریافت فراخوان‌ها
  const loadOpportunities = useCallback(async () => {
    if (section.slug !== 'opportunities') return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/opportunities', {
        cache: 'no-store',
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'دریافت فراخوان‌ها ناموفق بود.')
      }

      setOpportunities(result.data || [])
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در دریافت فراخوان‌ها'
      )
    } finally {
      setLoading(false)
    }
  }, [section.slug])

  // بارگذاری اطلاعات متناسب با بخش انتخاب‌شده
  useEffect(() => {
    loadActivities()
    loadProjects()
    loadOpportunities()
    loadCooperationRequests()
  }, [
    loadActivities,
    loadProjects,
    loadOpportunities,
    loadCooperationRequests,
  ])

  // حذف نیاز
  async function deleteActivity(id: string) {
    if (!window.confirm('آیا از حذف این نیاز مطمئن هستید؟')) return

    try {
      const response = await fetch(
        `/api/admin/needs?id=${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'حذف انجام نشد.')
      }

      await loadActivities()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'خطا در حذف نیاز')
    }
  }

  // تأیید نیاز
  async function approveActivity(id: string) {
    setError('')

    try {
      const response = await fetch('/api/admin/needs', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'تأیید نیاز انجام نشد.')
      }

      await loadActivities()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در تأیید نیاز'
      )
    }
  }

  // تغییر وضعیت یا یادداشت درخواست همکاری
  async function updateCooperationRequest(
    id: string,
    status?: string,
    adminNote?: string
  ) {
    try {
      setSavingCooperationRequest(true)
      setError('')

      const response = await fetch('/api/admin/cooperation-requests', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id,
          ...(status ? { status } : {}),
          ...(adminNote !== undefined ? { adminNote } : {}),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'ذخیره تغییرات ناموفق بود.'
        )
      }

      await loadCooperationRequests()

      setSelectedCooperationRequest((current) =>
        current?.id === id ? result.data : current
      )

      setCooperationAdminNote(result.data.adminNote || '')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'ذخیره تغییرات ناموفق بود.'
      )
    } finally {
      setSavingCooperationRequest(false)
    }
  }

  // شروع ویرایش پروژه
  function startEditingProject(project: Project) {
    setEditingProject(project.id)

    setProjectForm({
      title: project.title,
      description: project.description,
      province: project.province,
      city: project.city,
      activityId: project.activityId || '',
    })

    setProjectMessage('')
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // لغو ویرایش پروژه
  function cancelProjectEditing() {
    setEditingProject(null)
    setProjectForm(emptyProjectForm)
    setProjectMessage('')
  }

  // ذخیره ویرایش پروژه
  async function handleProjectSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!editingProject) return

    setSavingProject(true)
    setError('')
    setProjectMessage('')

    try {
      const response = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingProject,
          ...projectForm,
          activityId: projectForm.activityId || null,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'ویرایش پروژه ناموفق بود.')
      }

      setProjectMessage('پروژه با موفقیت ویرایش شد.')
      setEditingProject(null)
      setProjectForm(emptyProjectForm)

      await loadProjects()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در ویرایش پروژه'
      )
    } finally {
      setSavingProject(false)
    }
  }

  // شروع ویرایش فراخوان
  function startEditingOpportunity(opportunity: Opportunity) {
    setEditingOpportunity(opportunity.id)

    setOpportunityForm({
      title: opportunity.title,
      description: opportunity.description,
      type: opportunity.type,
      province: opportunity.province || '',
      city: opportunity.city || '',
      capacity: String(opportunity.capacity),
      deadline: opportunity.deadline
        ? new Date(opportunity.deadline).toISOString().slice(0, 10)
        : '',
    })

    setOpportunityMessage('')
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // لغو ویرایش فراخوان
  function cancelOpportunityEditing() {
    setEditingOpportunity(null)
    setOpportunityForm(emptyOpportunityForm)
    setShowForm(false)
  }

  // ثبت یا ویرایش فراخوان
  async function handleOpportunitySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setSavingOpportunity(true)
    setError('')
    setOpportunityMessage('')

    try {
      const response = await fetch('/api/admin/opportunities', {
        method: editingOpportunity ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...(editingOpportunity ? { id: editingOpportunity } : {}),
          ...opportunityForm,
          capacity: Number(opportunityForm.capacity),
          province: opportunityForm.province || null,
          city: opportunityForm.city || null,
          deadline: opportunityForm.deadline || null,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'ذخیره فراخوان ناموفق بود.')
      }

      setOpportunityMessage(
        editingOpportunity
          ? 'فراخوان با موفقیت ویرایش شد.'
          : 'فراخوان با موفقیت ثبت شد. برای نمایش عمومی، آن را منتشر کنید.'
      )

      setEditingOpportunity(null)
      setOpportunityForm(emptyOpportunityForm)
      setShowForm(false)

      await loadOpportunities()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در ذخیره فراخوان'
      )
    } finally {
      setSavingOpportunity(false)
    }
  }

  // تغییر وضعیت فراخوان
  async function changeOpportunityStatus(id: string, status: string) {
    setError('')

    try {
      const response = await fetch('/api/admin/opportunities', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'تغییر وضعیت فراخوان ناموفق بود.'
        )
      }

      await loadOpportunities()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در تغییر وضعیت'
      )
    }
  }

  // حذف فراخوان
  async function deleteOpportunity(id: string) {
    if (!window.confirm('آیا از حذف این فراخوان مطمئن هستید؟')) return

    setError('')

    try {
      const response = await fetch(
        `/api/admin/opportunities?id=${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'حذف فراخوان ناموفق بود.')
      }

      if (editingOpportunity === id) {
        cancelOpportunityEditing()
      }

      await loadOpportunities()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در حذف فراخوان'
      )
    }
  }

  // تغییر وضعیت پروژه
  async function changeProjectStatus(id: string, status: string) {
    setError('')

    try {
      const response = await fetch('/api/admin/projects', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'تغییر وضعیت پروژه ناموفق بود.'
        )
      }

      setProjectMessage(
        status === 'PUBLISHED'
          ? 'پروژه با موفقیت منتشر شد.'
          : status === 'CLOSED'
            ? 'انتشار پروژه بسته شد.'
            : 'پروژه به پیش‌نویس برگشت.'
      )

      await loadProjects()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در تغییر وضعیت پروژه'
      )
    }
  }

  // حذف پروژه
  async function deleteProject(id: string) {
    if (!window.confirm('آیا از حذف این پروژه مطمئن هستید؟')) return

    setError('')

    try {
      const response = await fetch(
        `/api/admin/projects?id=${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'حذف پروژه ناموفق بود.')
      }

      if (editingProject === id) {
        cancelProjectEditing()
      }

      await loadProjects()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'خطا در حذف پروژه'
      )
    }
  }

  if (!details) return null

  // جست‌وجوی نیازها
  const filteredActivities = activities.filter((activity) =>
    `${activity.title} ${activity.province} ${activity.city} ${activity.skill}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // جست‌وجوی پروژه‌ها
  const filteredProjects = projects.filter((project) =>
    `${project.title} ${project.description} ${project.province} ${project.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // جست‌وجوی درخواست‌های همکاری
  const filteredCooperationRequests = cooperationRequests.filter((item) =>
    `${item.fullName} ${item.phone} ${item.email || ''} ${item.cooperationType} ${item.province || ''} ${item.city || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // جست‌وجوی فراخوان‌ها
  const filteredOpportunities = opportunities.filter((item) =>
    `${item.title} ${item.description} ${item.type} ${item.province || ''} ${item.city || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="text-sm font-bold text-primary">
            فضای مدیریت هم‌وطن
          </span>

          <h1 className="text-2xl font-black md:text-3xl">
            {section.title}
          </h1>

          <p className="text-sm leading-7 text-muted-foreground">
            {details.description}
          </p>
        </div>

        {section.slug === 'needs' ? (
          <button
            type="button"
            onClick={() => {
              setEditingActivity(null)
              setShowForm(!showForm)
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
          >
            <Plus size={17} />
            {showForm ? 'بستن فرم' : details.action}
          </button>
        ) : section.slug === 'projects' ? (
          <Link
            href="/admin/projects/create"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
          >
            <Plus size={17} />
            ایجاد پروژه جدید
          </Link>
        ) : section.slug === 'opportunities' ? (
          <button
            type="button"
            onClick={() => {
              if (showForm || editingOpportunity) {
                cancelOpportunityEditing()
              } else {
                setOpportunityForm(emptyOpportunityForm)
                setOpportunityMessage('')
                setShowForm(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
          >
            <Plus size={17} />
            {showForm || editingOpportunity
              ? 'بستن فرم'
              : 'ایجاد فراخوان جدید'}
          </button>
        ) : section.slug === 'cooperation-requests' ? (
          <button
            type="button"
            onClick={loadCooperationRequests}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-bold hover:bg-muted"
          >
            <Database size={17} />
            بروزرسانی درخواست‌ها
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-xl bg-muted px-4 text-sm font-bold text-muted-foreground"
          >
            <Plus size={17} />
            {details.action}
          </button>
        )}
      </div>

      {/* فرم نیازمندی */}
      {section.slug === 'needs' && showForm && (
        <NeedForm
          key={editingActivity?.id ?? 'new'}
          initialData={editingActivity}
          onCancel={() => {
            setShowForm(false)
            setEditingActivity(null)
          }}
          onSuccess={() => {
            setShowForm(false)
            setEditingActivity(null)
            loadActivities()
          }}
        />
      )}

      {/* فرم ویرایش پروژه */}
      {section.slug === 'projects' && editingProject && (
        <form
          onSubmit={handleProjectSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 md:p-8"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-black">ویرایش پروژه</h2>

            <button
              type="button"
              onClick={cancelProjectEditing}
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              aria-label="بستن فرم"
            >
              <X size={19} />
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-bold">
              عنوان پروژه

              <input
                required
                maxLength={150}
                value={projectForm.title}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    title: e.target.value,
                  })
                }
                className="min-h-11 rounded-lg border border-border bg-background px-3"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-bold">
              نیاز مرتبط

              <select
                value={projectForm.activityId}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    activityId: e.target.value,
                  })
                }
                className="min-h-11 rounded-lg border border-border bg-background px-3"
              >
                <option value="">بدون نیاز مرتبط</option>

                {needs.map((need) => (
                  <option key={need.id} value={need.id}>
                    {need.title} - {need.city}، {need.province}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm font-bold">
              استان

              <input
                required
                maxLength={100}
                value={projectForm.province}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    province: e.target.value,
                  })
                }
                className="min-h-11 rounded-lg border border-border bg-background px-3"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-bold">
              شهر

              <input
                required
                maxLength={100}
                value={projectForm.city}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    city: e.target.value,
                  })
                }
                className="min-h-11 rounded-lg border border-border bg-background px-3"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-bold md:col-span-2">
              شرح پروژه

              <textarea
                required
                maxLength={5000}
                rows={5}
                value={projectForm.description}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    description: e.target.value,
                  })
                }
                className="rounded-lg border border-border bg-background p-3"
              />
            </label>
          </div>

          {projectMessage && (
            <p className="rounded-xl bg-green-500/10 p-3 text-sm text-green-700">
              {projectMessage}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={savingProject}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground disabled:opacity-60"
            >
              {savingProject ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {savingProject ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
            </button>

            <button
              type="button"
              onClick={cancelProjectEditing}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 text-sm font-bold"
            >
              انصراف
            </button>
          </div>
        </form>
      )}

      {/* فرم ثبت و ویرایش فراخوان */}
      {section.slug === 'opportunities' &&
        (showForm || Boolean(editingOpportunity)) && (
          <form
            onSubmit={handleOpportunitySubmit}
            className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 md:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-black">
                {editingOpportunity
                  ? 'ویرایش فراخوان'
                  : 'ثبت فراخوان جدید'}
              </h2>

              {editingOpportunity && (
                <button
                  type="button"
                  onClick={cancelOpportunityEditing}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                  aria-label="لغو ویرایش"
                >
                  <X size={19} />
                </button>
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-bold">
                عنوان فراخوان

                <input
                  required
                  maxLength={150}
                  value={opportunityForm.title}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      title: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold">
                نوع فراخوان

                <select
                  required
                  value={opportunityForm.type}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      type: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                >
                  <option value="EVENT">رویداد و برنامه</option>
                  <option value="VOLUNTEER">جذب داوطلب</option>
                  <option value="SKILL">جذب تخصص و مهارت</option>
                  <option value="DONATION">کمک و حمایت مردمی</option>
                  <option value="PUBLIC">مشارکت عمومی</option>
                </select>
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold">
                استان

                <input
                  maxLength={100}
                  value={opportunityForm.province}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      province: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold">
                شهر

                <input
                  maxLength={100}
                  value={opportunityForm.city}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      city: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold">
                ظرفیت

                <input
                  type="number"
                  min="0"
                  step="1"
                  value={opportunityForm.capacity}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      capacity: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold">
                مهلت ثبت‌نام

                <input
                  type="date"
                  value={opportunityForm.deadline}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      deadline: e.target.value,
                    })
                  }
                  className="min-h-11 rounded-lg border border-border bg-background px-3"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-bold md:col-span-2">
                توضیحات فراخوان

                <textarea
                  required
                  maxLength={5000}
                  rows={5}
                  value={opportunityForm.description}
                  onChange={(e) =>
                    setOpportunityForm({
                      ...opportunityForm,
                      description: e.target.value,
                    })
                  }
                  className="rounded-lg border border-border bg-background p-3"
                />
              </label>
            </div>

            {opportunityMessage && (
              <p className="rounded-xl bg-green-500/10 p-3 text-sm text-green-700">
                {opportunityMessage}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={savingOpportunity}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground disabled:opacity-60"
              >
                {savingOpportunity ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {savingOpportunity
                  ? 'در حال ذخیره...'
                  : editingOpportunity
                    ? 'ذخیره تغییرات'
                    : 'ثبت فراخوان'}
              </button>

              {editingOpportunity && (
                <button
                  type="button"
                  onClick={cancelOpportunityEditing}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 text-sm font-bold"
                >
                  انصراف
                </button>
              )}
            </div>
          </form>
        )}

      {/* روند مدیریت */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-base font-black">روند این بخش</h2>
          <p className="text-sm text-muted-foreground">
            مراحل مدیریت اطلاعات
          </p>
        </div>

        <ol className="flex flex-wrap gap-2">
          {details.workflow.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-bold"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-muted text-xs text-primary">
                {(index + 1).toLocaleString('fa-IR')}
              </span>

              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* فهرست اطلاعات */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-muted text-primary">
              <HandHeart size={20} />
            </span>

            <div>
              <h2 className="font-black">{details.listTitle}</h2>

              <p className="text-xs text-muted-foreground">
                {section.slug === 'needs'
                  ? `${activities.length.toLocaleString('fa-IR')} نیاز ثبت‌شده`
                  : section.slug === 'projects'
                    ? `${projects.length.toLocaleString('fa-IR')} پروژه ثبت‌شده`
                    : section.slug === 'opportunities'
                      ? `${opportunities.length.toLocaleString('fa-IR')} فراخوان ثبت‌شده`
                      : section.slug === 'cooperation-requests'
                        ? `${cooperationRequests.length.toLocaleString('fa-IR')} درخواست ثبت‌شده`
                        : 'مدیریت اطلاعات'}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-muted px-3 py-2 text-xs font-bold text-muted-foreground">
            {[
              'needs',
              'projects',
              'opportunities',
              'cooperation-requests',
            ].includes(section.slug)
              ? 'اتصال API فعال'
              : 'در انتظار اتصال'}
          </span>
        </div>

        {/* بخش نیازمندی‌ها */}
        {section.slug === 'needs' ? (
          <>
            <div className="flex flex-wrap gap-3 border-b border-border p-5">
              <label className="flex min-h-10 min-w-48 flex-1 items-center gap-2 rounded-lg border border-border px-3">
                <Search size={17} />

                <span className="sr-only">جستجو</span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجو در نیازها..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="m-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-right text-sm">
                <thead className="bg-background text-muted-foreground">
                  <tr>
                    {details.columns.map((column) => (
                      <th key={column} className="px-5 py-4 font-bold">
                        {column}
                      </th>
                    ))}

                    <th className="px-5 py-4">عملیات</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={details.columns.length + 1}
                        className="p-10 text-center"
                      >
                        در حال دریافت اطلاعات...
                      </td>
                    </tr>
                  ) : filteredActivities.length === 0 ? (
                    <tr>
                      <td
                        colSpan={details.columns.length + 1}
                        className="p-10 text-center text-muted-foreground"
                      >
                        <Database className="mx-auto mb-3" />
                        {search
                          ? 'نتیجه‌ای پیدا نشد.'
                          : 'هنوز نیازی ثبت نشده است.'}
                      </td>
                    </tr>
                  ) : (
                    filteredActivities.map((activity) => (
                      <tr
                        key={activity.id}
                        className="border-t border-border"
                      >
                        <td className="px-5 py-4 font-bold">
                          {activity.title}
                        </td>

                        <td className="px-5 py-4">
                          {activity.skill}
                        </td>

                        <td className="px-5 py-4">
                          {activity.province}، {activity.city}
                        </td>

                        <td className="px-5 py-4">
                          {activity.status}
                        </td>

                        <td className="px-5 py-4">
                          {new Date(activity.createdAt).toLocaleDateString('fa-IR')}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            {activity.status !== 'APPROVED' && (
                              <button
                                type="button"
                                onClick={() => approveActivity(activity.id)}
                                className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                title="تأیید نیاز"
                                aria-label={`تأیید ${activity.title}`}
                              >
                                <CheckCircle2 size={17} />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setEditingActivity(activity)
                                setShowForm(true)
                                window.scrollTo({
                                  top: 0,
                                  behavior: 'smooth',
                                })
                              }}
                              className="rounded-lg p-2 text-primary hover:bg-muted"
                              title="ویرایش نیاز"
                              aria-label={`ویرایش ${activity.title}`}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteActivity(activity.id)}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                              title="حذف نیاز"
                              aria-label={`حذف ${activity.title}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : section.slug === 'projects' ? (
          <>
            <div className="flex flex-wrap gap-3 border-b border-border p-5">
              <label className="flex min-h-10 min-w-48 flex-1 items-center gap-2 rounded-lg border border-border px-3">
                <Search size={17} />

                <span className="sr-only">جستجو</span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجو در پروژه‌ها..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="m-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-right text-sm">
                <thead className="bg-background text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4">عنوان پروژه</th>
                    <th className="px-5 py-4">نیاز مرتبط</th>
                    <th className="px-5 py-4">موقعیت</th>
                    <th className="px-5 py-4">وضعیت</th>
                    <th className="px-5 py-4">تاریخ ثبت</th>
                    <th className="px-5 py-4">عملیات</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="p-10 text-center">
                        در حال دریافت پروژه‌ها...
                      </td>
                    </tr>
                  ) : filteredProjects.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-10 text-center text-muted-foreground"
                      >
                        <Database className="mx-auto mb-3" />

                        {search
                          ? 'پروژه‌ای با این مشخصات پیدا نشد.'
                          : 'هنوز پروژه‌ای ثبت نشده است.'}
                      </td>
                    </tr>
                  ) : (
                    filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="border-t border-border"
                      >
                        <td className="px-5 py-4 font-bold">
                          {project.title}
                        </td>

                        <td className="px-5 py-4">
                          {project.activity?.title || 'بدون نیاز مرتبط'}
                        </td>

                        <td className="px-5 py-4">
                          {project.province}، {project.city}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold">
                            {project.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {new Date(project.createdAt).toLocaleDateString('fa-IR')}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1">
                            {project.status !== 'PUBLISHED' ? (
                              <button
                                type="button"
                                onClick={() =>
                                  changeProjectStatus(project.id, 'PUBLISHED')
                                }
                                className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                title="انتشار پروژه"
                                aria-label={`انتشار ${project.title}`}
                              >
                                <CheckCircle2 size={17} />
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  changeProjectStatus(project.id, 'CLOSED')
                                }
                                className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                                title="بستن انتشار پروژه"
                                aria-label={`بستن انتشار ${project.title}`}
                              >
                                <X size={17} />
                              </button>
                            )}

                            {project.status !== 'DRAFT' && (
                              <button
                                type="button"
                                onClick={() =>
                                  changeProjectStatus(project.id, 'DRAFT')
                                }
                                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                title="بازگرداندن به پیش‌نویس"
                                aria-label={`پیش‌نویس کردن ${project.title}`}
                              >
                                <Database size={17} />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => startEditingProject(project)}
                              className="rounded-lg p-2 text-primary hover:bg-muted"
                              title="ویرایش پروژه"
                              aria-label={`ویرایش ${project.title}`}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteProject(project.id)}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                              title="حذف پروژه"
                              aria-label={`حذف ${project.title}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : section.slug === 'opportunities' ? (
          <>
            {opportunityMessage && (
              <p className="m-5 rounded-xl bg-green-500/10 p-3 text-sm text-green-700">
                {opportunityMessage}
              </p>
            )}

            <div className="flex flex-wrap gap-3 border-b border-border p-5">
              <label className="flex min-h-10 min-w-48 flex-1 items-center gap-2 rounded-lg border border-border px-3">
                <Search size={17} />

                <span className="sr-only">جستجو</span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجو در فراخوان‌ها..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="m-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-right text-sm">
                <thead className="bg-background text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4">عنوان</th>
                    <th className="px-5 py-4">نوع</th>
                    <th className="px-5 py-4">موقعیت</th>
                    <th className="px-5 py-4">ظرفیت</th>
                    <th className="px-5 py-4">مهلت</th>
                    <th className="px-5 py-4">وضعیت</th>
                    <th className="px-5 py-4">عملیات</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="p-10 text-center">
                        در حال دریافت فراخوان‌ها...
                      </td>
                    </tr>
                  ) : filteredOpportunities.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="p-10 text-center text-muted-foreground"
                      >
                        <Database className="mx-auto mb-3" />
                        {search
                          ? 'فراخوانی با این مشخصات پیدا نشد.'
                          : 'هنوز فراخوانی ثبت نشده است.'}
                      </td>
                    </tr>
                  ) : (
                    filteredOpportunities.map((item) => (
                      <tr key={item.id} className="border-t border-border">
                        <td className="px-5 py-4 font-bold">
                          {item.title}
                        </td>

                        <td className="px-5 py-4">{item.type}</td>

                        <td className="px-5 py-4">
                          {[item.province, item.city]
                            .filter(Boolean)
                            .join('، ') || 'سراسری'}
                        </td>

                        <td className="px-5 py-4">
                          {item.capacity.toLocaleString('fa-IR')}
                        </td>

                        <td className="px-5 py-4">
                          {item.deadline
                            ? new Date(item.deadline).toLocaleDateString('fa-IR')
                            : 'بدون مهلت'}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold">
                            {item.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1">
                            {item.status !== 'PUBLISHED' ? (
                              <button
                                type="button"
                                onClick={() =>
                                  changeOpportunityStatus(item.id, 'PUBLISHED')
                                }
                                className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                title="انتشار فراخوان"
                                aria-label={`انتشار ${item.title}`}
                              >
                                <CheckCircle2 size={17} />
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  changeOpportunityStatus(item.id, 'CLOSED')
                                }
                                className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                                title="بستن فراخوان"
                                aria-label={`بستن ${item.title}`}
                              >
                                <X size={17} />
                              </button>
                            )}

                            {item.status !== 'DRAFT' && (
                              <button
                                type="button"
                                onClick={() =>
                                  changeOpportunityStatus(item.id, 'DRAFT')
                                }
                                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                                title="بازگرداندن به پیش‌نویس"
                                aria-label={`پیش‌نویس کردن ${item.title}`}
                              >
                                <Database size={17} />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => startEditingOpportunity(item)}
                              className="rounded-lg p-2 text-primary hover:bg-muted"
                              title="ویرایش فراخوان"
                              aria-label={`ویرایش ${item.title}`}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteOpportunity(item.id)}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                              title="حذف فراخوان"
                              aria-label={`حذف ${item.title}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : section.slug === 'cooperation-requests' ? (
          <>
            {/* جست‌وجوی درخواست‌ها */}
            <div className="flex flex-wrap gap-3 border-b border-border p-5">
              <label className="flex min-h-10 min-w-48 flex-1 items-center gap-2 rounded-lg border border-border px-3">
                <Search size={17} />

                <span className="sr-only">جستجو</span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجو بر اساس نام، تلفن یا نوع همکاری..."
                  className="w-full bg-transparent text-sm outline-none"
                />
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="m-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {/* جدول درخواست‌ها */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-right text-sm">
                <thead className="bg-background text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4">نام و نام خانوادگی</th>
                    <th className="px-5 py-4">شماره تماس</th>
                    <th className="px-5 py-4">نوع همکاری</th>
                    <th className="px-5 py-4">موقعیت</th>
                    <th className="px-5 py-4">وضعیت</th>
                    <th className="px-5 py-4">تاریخ ثبت</th>
                    <th className="px-5 py-4">عملیات</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="p-10 text-center">
                        در حال دریافت درخواست‌ها...
                      </td>
                    </tr>
                  ) : filteredCooperationRequests.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="p-10 text-center text-muted-foreground"
                      >
                        <Database className="mx-auto mb-3" />
                        {search
                          ? 'درخواستی با این مشخصات پیدا نشد.'
                          : 'هنوز درخواستی ثبت نشده است.'}
                      </td>
                    </tr>
                  ) : (
                    filteredCooperationRequests.map((item) => (
                      <tr key={item.id} className="border-t border-border">
                        <td className="px-5 py-4 font-bold">
                          {item.fullName}
                        </td>

                        <td className="px-5 py-4" dir="ltr">
                          {item.phone}
                        </td>

                        <td className="px-5 py-4">
                          {item.cooperationType}
                        </td>

                        <td className="px-5 py-4">
                          {[item.province, item.city]
                            .filter(Boolean)
                            .join('، ') || '—'}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              item.status === 'APPROVED'
                                ? 'bg-green-100 text-green-700'
                                : item.status === 'REJECTED'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {item.status === 'PENDING'
                              ? 'در انتظار بررسی'
                              : item.status === 'APPROVED'
                                ? 'تأیید شده'
                                : item.status === 'REJECTED'
                                  ? 'رد شده'
                                  : item.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {new Date(item.createdAt).toLocaleDateString('fa-IR')}
                        </td>

                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCooperationRequest(item)
                              setCooperationAdminNote(item.adminNote || '')
                            }}
                            className="rounded-lg border border-border px-3 py-2 text-xs font-bold hover:bg-muted"
                          >
                            مشاهده و بررسی
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* جزئیات و مدیریت درخواست انتخاب‌شده */}
            {selectedCooperationRequest && (
              <div className="m-5 space-y-5 rounded-2xl border border-border bg-background p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black">
                      جزئیات درخواست همکاری
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      اطلاعات ثبت‌شده توسط متقاضی
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCooperationRequest(null)}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                    aria-label="بستن جزئیات"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      نام و نام خانوادگی
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.fullName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      شماره تماس
                    </p>
                    <p className="mt-1 font-bold" dir="ltr">
                      {selectedCooperationRequest.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      ایمیل
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.email || 'ثبت نشده'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      نوع همکاری
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.cooperationType}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      استان
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.province || 'ثبت نشده'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      شهر
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.city || 'ثبت نشده'}
                    </p>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <p className="text-xs text-muted-foreground">
                      مهارت‌ها و تخصص‌ها
                    </p>
                    <p className="mt-1 font-bold">
                      {selectedCooperationRequest.skills || 'ثبت نشده'}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs text-muted-foreground">
                    توضیحات متقاضی
                  </p>

                  <div className="whitespace-pre-wrap rounded-xl bg-muted p-4 text-sm leading-8">
                    {selectedCooperationRequest.description}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold">
                    یادداشت مدیر
                  </label>

                  <textarea
                    value={cooperationAdminNote}
                    onChange={(e) =>
                      setCooperationAdminNote(e.target.value)
                    }
                    rows={3}
                    placeholder="یادداشت داخلی برای پیگیری این درخواست..."
                    className="w-full rounded-xl border border-border bg-card p-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />

                  <button
                    type="button"
                    disabled={savingCooperationRequest}
                    onClick={() =>
                      updateCooperationRequest(
                        selectedCooperationRequest.id,
                        undefined,
                        cooperationAdminNote
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-bold hover:bg-muted disabled:opacity-50"
                  >
                    {savingCooperationRequest ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}
                    ذخیره یادداشت
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-border pt-5">
                  <button
                    type="button"
                    disabled={savingCooperationRequest}
                    onClick={() =>
                      updateCooperationRequest(
                        selectedCooperationRequest.id,
                        'APPROVED'
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />
                    تأیید درخواست
                  </button>

                  <button
                    type="button"
                    disabled={savingCooperationRequest}
                    onClick={() =>
                      updateCooperationRequest(
                        selectedCooperationRequest.id,
                        'REJECTED'
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <X size={17} />
                    رد درخواست
                  </button>

                  <button
                    type="button"
                    disabled={savingCooperationRequest}
                    onClick={() =>
                      updateCooperationRequest(
                        selectedCooperationRequest.id,
                        'PENDING'
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-bold hover:bg-muted disabled:opacity-50"
                  >
                    بازگرداندن به انتظار بررسی
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-10 text-center text-sm text-muted-foreground">
            این بخش هنوز به دیتابیس متصل نشده است.
          </div>
        )}
      </section>

      <Link
        href="/admin/dashboard"
        className="inline-flex items-center gap-2 self-start text-sm font-bold text-primary hover:underline"
      >
        بازگشت به داشبورد
        <ArrowLeft size={16} />
      </Link>
    </>
  )
}
