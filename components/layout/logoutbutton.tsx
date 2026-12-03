'use client'

import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={logout}
      className="min-h-10 rounded-full border border-secondary/30 px-4 text-xs font-bold transition hover:bg-secondary/10"
    >
      خروج
    </button>
  )
}