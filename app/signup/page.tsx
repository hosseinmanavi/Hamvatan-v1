import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth/session'
import AuthForm from '@/components/auth/authform'

export const metadata = { title: 'ساخت حساب' }

export default async function SignupPage() {
  if (await getSession()) redirect('/')
  return <AuthForm mode="signup" />
}