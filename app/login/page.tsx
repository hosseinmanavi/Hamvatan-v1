import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth/session'
import AuthForm from '@/components/auth/authform'

export const metadata = { title: 'ورود' }

export default async function LoginPage() {
  if (await getSession()) redirect('/')
  return <AuthForm mode="login" />
}