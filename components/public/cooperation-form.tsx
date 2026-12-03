
'use client'

import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  cooperationType: '',
  skills: '',
  province: '',
  city: '',
  description: '',
}

export default function CooperationForm() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess(false)

    setLoading(true)

    try {
      const response = await fetch('/api/cooperation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'ثبت درخواست انجام نشد.')
      }

      setForm(initialForm)
      setSuccess(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'خطایی رخ داد. لطفاً دوباره تلاش کنید.'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <h2 className="text-xl font-black text-secondary">
          فرم درخواست همکاری
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          لطفاً اطلاعات خود را با دقت وارد کنید.
        </p>
      </div>

      {success && (
        <div className="flex items-start gap-3 rounded-xl bg-green-500/10 p-4 text-sm leading-7 text-green-700">
          <CheckCircle2 className="mt-1 shrink-0" size={20} />
          درخواست همکاری شما با موفقیت ثبت شد. از همراهی شما سپاسگزاریم.
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-500/10 p-4 text-sm leading-7 text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            نام و نام خانوادگی *
          </label>
          <input
            required
            maxLength={120}
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            className={inputClass}
            placeholder="نام کامل شما"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            شماره موبایل *
          </label>
          <input
            required
            type="tel"
            inputMode="numeric"
            maxLength={11}
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className={inputClass}
            placeholder="09123456789"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            ایمیل
          </label>
          <input
            type="email"
            maxLength={200}
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={inputClass}
            placeholder="example@email.com"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            نوع همکاری *
          </label>
          <select
            required
            value={form.cooperationType}
            onChange={(e) =>
              updateField('cooperationType', e.target.value)
            }
            className={inputClass}
          >
            <option value="">انتخاب کنید</option>
            <option value="VOLUNTEER">همکاری داوطلبانه</option>
            <option value="SPECIALIST">همکاری تخصصی</option>
            <option value="ORGANIZATION">همکاری سازمانی</option>
            <option value="FINANCIAL">حمایت مالی</option>
            <option value="IDEA">ارائه ایده و پیشنهاد</option>
            <option value="OTHER">سایر موارد</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            استان
          </label>
          <input
            maxLength={100}
            value={form.province}
            onChange={(e) => updateField('province', e.target.value)}
            className={inputClass}
            placeholder="نام استان"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-secondary">
            شهر
          </label>
          <input
            maxLength={100}
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            className={inputClass}
            placeholder="نام شهر"
          />
        </div>

      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-secondary">
          مهارت‌ها و تخصص‌ها
        </label>
        <textarea
          rows={3}
          maxLength={2000}
          value={form.skills}
          onChange={(e) => updateField('skills', e.target.value)}
          className={inputClass}
          placeholder="مثلاً برنامه‌نویسی، طراحی، مدیریت، آموزش و..."
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-secondary">
          توضیحات و پیشنهاد همکاری *
        </label>
        <textarea
          required
          rows={5}
          minLength={10}
          maxLength={5000}
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          className={inputClass}
          placeholder="درباره زمینه همکاری و پیشنهادی که دارید توضیح دهید..."
        />
      </div>

      <p className="text-xs leading-6 text-muted-foreground">
        اطلاعات شما برای بررسی درخواست همکاری دریافت می‌شود.
      </p>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send size={18} />
        {loading ? 'در حال ارسال...' : 'ثبت درخواست همکاری'}
      </button>

    </form>
  )
}
