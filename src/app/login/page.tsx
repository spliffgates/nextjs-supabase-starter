'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { loginAction } from './actions'

export default function LoginPage() {
  const [error, formAction, pending] = useActionState(loginAction, null)

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: '#0F1729' }}>
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-white tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm" style={{ color: '#94a3b8' }}>
            Log in to continue
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          <div className="space-y-1">
            <label htmlFor="email" className="block text-sm font-medium text-white">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg px-4 py-3 text-white text-sm outline-none focus:ring-2 transition-colors"
              style={{ backgroundColor: '#1e2d4a', border: '1px solid #2d4060', color: 'white' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#14B8A6')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#2d4060')}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="block text-sm font-medium text-white">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 transition-colors"
              style={{ backgroundColor: '#1e2d4a', border: '1px solid #2d4060', color: 'white' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#14B8A6')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#2d4060')}
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg px-4 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60 mt-2"
            style={{ backgroundColor: '#14B8A6' }}
          >
            {pending ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: '#94a3b8' }}>
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-medium" style={{ color: '#14B8A6' }}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
