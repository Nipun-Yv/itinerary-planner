'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Plane } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: isLogin ? 'login' : 'signup',
          ...formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-shell">
      <div className="page-container flex min-h-screen items-center justify-center py-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#dddddd] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.08)] lg:grid-cols-[1.05fr_0.95fr]">
          <section className="hidden bg-[#222222] p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 font-semibold">
                <span className="grid size-9 place-items-center rounded-full bg-primary">
                  <Plane className="size-5" aria-hidden="true" />
                </span>
                TripPlanner
              </Link>
              <h1 className="mt-10 text-4xl font-semibold leading-tight">
                Plan trips with clarity, not chaos.
              </h1>
              <p className="mt-4 max-w-md text-white/70">
                Sign in to choose destinations, curate activities, and generate a polished itinerary.
              </p>
            </div>
            <p className="text-sm text-white/50">Beautiful planning for your next journey.</p>
          </section>

          <section className="p-8 md:p-10">
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#6a6a6a] hover:text-[#222222]">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>

            <h2 className="text-3xl font-semibold text-[#222222]">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-2 text-[#6a6a6a]">
              {isLogin ? 'Sign in to continue planning.' : 'Join TripPlanner and start your next itinerary.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {!isLogin && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#222222]">Full name</label>
                  <input
                    type="text"
                    required={!isLogin}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#dddddd] px-4 py-3 outline-none focus:border-[#222222]"
                  />
                </div>
              )}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#222222]">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#dddddd] px-4 py-3 outline-none focus:border-[#222222]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[#222222]">Password</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#dddddd] px-4 py-3 outline-none focus:border-[#222222]"
                  minLength={6}
                />
              </div>
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <Button type="submit" disabled={loading} className="h-12 w-full rounded-xl text-base font-semibold">
                {loading ? (isLogin ? 'Signing in...' : 'Creating account...') : (isLogin ? 'Sign in' : 'Create account')}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-[#6a6a6a]">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError('')
                  setFormData({ name: '', email: '', password: '' })
                }}
                className="font-semibold text-primary hover:underline"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
