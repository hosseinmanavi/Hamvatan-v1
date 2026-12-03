'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FiEye, FiEyeOff } from 'react-icons/fi'

const box =
  'flex h-11 items-center rounded-lg border border-[#e0e5e3] bg-white px-3 transition focus-within:border-[#6b8ba0]'
const input = 'h-full w-full bg-transparent text-sm text-[#233a4a] outline-none'

function Label({ text, children }: { text: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#394f5c]">
      {text}
      {children}
    </label>
  )
}

export default function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const isSignup = mode === 'signup'
  const router = useRouter()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')

    if (isSignup && password !== confirm) {
      setError('رمز عبور و تکرار آن یکسان نیستند.')
      return
    }

    setBusy(true)
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error ?? 'خطایی رخ داد. دوباره تلاش کنید.')
        return
      }
      router.push('/')
      router.refresh()
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto w-[min(440px,calc(100%-40px))] py-16">
      <form onSubmit={submit} className="space-y-4 rounded-xl border border-[#e8e9e6] bg-white p-7 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-[#18344c]">{isSignup ? 'ساخت حساب جدید' : 'ورود به هم‌وطن'}</h1>
          <p className="mt-1.5 text-xs leading-6 text-[#758187]">
            {isSignup
              ? 'با شماره موبایل ثبت‌نام کن و همراه محله‌ات شو.'
              : 'برای ادامه، شماره موبایل و رمز عبورت را وارد کن.'}
          </p>
        </div>

        {isSignup && (
          <Label text="نام و نام خانوادگی">
            <div className={box}>
              <input
                required
                minLength={2}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={input}
                placeholder="نام شما"
              />
            </div>
          </Label>
        )}

        <Label text="شماره موبایل">
          <div className={box}>
            <input
              required
              type="tel"
              inputMode="tel"
              dir="ltr"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`${input} text-right`}
              placeholder="۰۹۱۲۱۲۳۴۵۶۷"
            />
          </div>
        </Label>

        <Label text="رمز عبور">
          <div className={box}>
            <input
              required
              minLength={isSignup ? 8 : undefined}
              type={show ? 'text' : 'password'}
              dir="ltr"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${input} text-right`}
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? 'پنهان کردن رمز' : 'نمایش رمز'}
              className="shrink-0 text-gray-500 hover:text-[#153b59]"
            >
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {isSignup && <span className="text-[11px] font-normal text-[#8a928e]">حداقل ۸ کاراکتر</span>}
        </Label>

        {isSignup && (
          <Label text="تکرار رمز عبور">
            <div className={box}>
              <input
                required
                type={show ? 'text' : 'password'}
                dir="ltr"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className={`${input} text-right`}
              />
            </div>
          </Label>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="h-11 w-full rounded-lg bg-[#153b59] text-sm font-semibold text-white transition hover:bg-[#214e70] disabled:opacity-60"
        >
          {busy ? 'لطفاً صبر کن...' : isSignup ? 'ساخت حساب' : 'ورود'}
        </button>

        <p className="text-center text-xs text-[#758187]">
          {isSignup ? 'قبلاً حساب ساخته‌ای؟ ' : 'حساب نداری؟ '}
          <Link href={isSignup ? '/login' : '/signup'} className="font-semibold text-[#284a62] hover:text-[#b7893a]">
            {isSignup ? 'وارد شو' : 'ثبت‌نام کن'}
          </Link>
        </p>
      </form>
    </main>
  )
}