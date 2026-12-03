
'use client'

import { useEffect, useState, FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, Loader2, Save } from 'lucide-react'

type Need = {
  id: string
  title: string
  province: string
  city: string
}

export function ProjectFormPreview() {
  const [needs, setNeeds] = useState<Need[]>([])
  const [loadingNeeds, setLoadingNeeds] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    province: '',
    city: '',
    activityId: '',
  })

  useEffect(() => {
    let active = true

  async function loadNeeds() {
    try {
      const response = await fetch('/api/admin/projects', {
        cache: 'no-store',
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'دریافت نیازها ناموفق بود.')
      }

      if (active) {
        setNeeds(result.needs || [])
      }
    } catch (err) {
      if (active) {
        setError(
          err instanceof Error
            ? err.message
            : 'خطا در دریافت اطلاعات'
        )
      }
    } finally {
      if (active) {
        setLoadingNeeds(false)
      }
    }
  }

  loadNeeds()

  return () => {
    active = false
  }
  }, [])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    try {
      const response = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          activityId: form.activityId || null,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'ثبت پروژه ناموفق بود.')
      }

      setMessage('پروژه با موفقیت ثبت شد.')

      setForm({
        title: '',
        description: '',
        province: '',
        city: '',
        activityId: '',
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'خطا در ثبت پروژه'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin/projects"
          className="flex items-center gap-2 self-start text-sm font-bold text-primary"
        >
          <ArrowRight size={16} />
          بازگشت به پروژه‌ها
        </Link>

        <h1 className="text-2xl font-black md:text-3xl">
          ایجاد پروژه جدید
        </h1>

        <p className="text-sm leading-7 text-muted-foreground">
          اطلاعات پروژه را وارد کنید و آن را ثبت نمایید.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 md:p-8"
      >
        <div>
          <h2 className="font-black">اطلاعات پروژه</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            فیلدهای زیر را تکمیل کنید.
          </p>
        </div>

        {message && (
          <div
            role="status"
            className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-700"
          >
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600"
          >
            {error}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-bold">
            عنوان پروژه
            <input
              required
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="عنوان پروژه را وارد کنید"
              className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-bold">
            نیاز مرتبط
            <select
              name="activityId"
              value={form.activityId}
              onChange={handleChange}
              disabled={loadingNeeds}
              className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground"
            >
              <option value="">
                بدون ارتباط با نیاز
              </option>

              {needs.map((need) => (
                <option key={need.id} value={need.id}>
                  {need.title} - {need.city}، {need.province}
                </option>
              ))}
            </select>

            {loadingNeeds && (
              <span className="text-xs text-muted-foreground">
                در حال دریافت نیازها...
              </span>
            )}

            {!loadingNeeds && needs.length === 0 && (
              <span className="text-xs text-muted-foreground">
                هنوز نیاز تأییدشده‌ای برای انتخاب وجود ندارد.
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2 text-sm font-bold">
            استان
            <input
              required
              name="province"
              value={form.province}
              onChange={handleChange}
              placeholder="مثلاً تهران"
              className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-bold">
            شهر
            <input
              required
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="مثلاً تهران"
              className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-bold md:col-span-2">
            شرح پروژه
            <textarea
              required
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="توضیحات کامل پروژه را وارد کنید..."
              className="rounded-lg border border-border bg-background p-3 text-foreground"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              در حال ثبت...
            </>
          ) : (
            <>
              <Save size={17} />
              ثبت پروژه
            </>
          )}
        </button>
      </form>
    </div>
  )
}