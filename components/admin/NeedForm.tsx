
'use client'

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

type NeedData = {
  id: string
  title: string
  description: string
  province: string
  city: string
  neighborhood: string | null
  skill: string
}

type NeedFormProps = {
  onSuccess: () => void
  onCancel: () => void
  initialData?: NeedData | null
}

const emptyForm = {
  title: '',
  description: '',
  province: '',
  city: '',
  neighborhood: '',
  skill: '',
}

export function NeedForm({
  onSuccess,
  onCancel,
  initialData,
}: NeedFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: initialData?.title ?? '',
    description: initialData?.description ?? '',
    province: initialData?.province ?? '',
    city: initialData?.city ?? '',
    neighborhood: initialData?.neighborhood ?? '',
    skill: initialData?.skill ?? '',
  })

  function updateField(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const isEditing = Boolean(initialData?.id)

      const response = await fetch('/api/admin/needs', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          ...(isEditing ? { id: initialData!.id } : {}),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || (isEditing ? 'ویرایش انجام نشد.' : 'ثبت نیاز انجام نشد.')
        )
      }

      setForm(emptyForm)
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در ذخیره اطلاعات')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary'

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 md:p-6"
    >
      <div>
        <h2 className="text-lg font-black">
          {initialData ? 'ویرایش نیاز' : 'ثبت نیاز جدید'}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          اطلاعات نیاز مردمی را وارد کنید.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold">
          عنوان نیاز *
          <input required name="title" value={form.title} onChange={updateField}
            className={inputClass} placeholder="عنوان نیاز" maxLength={150} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold">
          دسته‌بندی یا مهارت *
          <input required name="skill" value={form.skill} onChange={updateField}
            className={inputClass} placeholder="مثلاً آموزشی" maxLength={100} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold">
          استان *
          <input required name="province" value={form.province} onChange={updateField}
            className={inputClass} placeholder="نام استان" maxLength={100} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold">
          شهر *
          <input required name="city" value={form.city} onChange={updateField}
            className={inputClass} placeholder="نام شهر" maxLength={100} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold md:col-span-2">
          محله
          <input name="neighborhood" value={form.neighborhood} onChange={updateField}
            className={inputClass} placeholder="نام محله (اختیاری)" maxLength={100} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold md:col-span-2">
          توضیحات نیاز *
          <textarea required name="description" value={form.description}
            onChange={updateField}
            className={`${inputClass} min-h-32 resize-y`}
            placeholder="توضیحات کامل نیاز را وارد کنید..." maxLength={5000} />
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={loading}
          className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground disabled:opacity-50">
          {loading
            ? 'در حال ذخیره...'
            : initialData
              ? 'ذخیره تغییرات'
              : 'ثبت نیاز'}
        </button>

        <button type="button" onClick={onCancel}
          className="rounded-xl border border-border px-6 py-3 text-sm font-bold">
          انصراف
        </button>
      </div>
    </form>
  )
}
