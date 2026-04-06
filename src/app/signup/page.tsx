'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { signupAction } from './actions'

export default function SignupPage() {
  const [error, formAction, pending] = useActionState(signupAction, null)

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: '#0F1729' }}>
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-white tracking-tight">Create account</h1>
          <p className="mt-2 text-sm" style={{ color: '#94a3b8' }}>
            Get started today
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          <div className="space-y-1">
            <label htmlFor="display_name" className="block text-sm font-medium text-white">
              Name
            </label>
            <input
              id="display_name"
              name="display_name"
              type="text"
              autoComplete="name"
              required
              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-colors"
              style={{ backgroundColor: '#1e2d4a', border: '1px solid #2d4060', color: 'white' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#14B8A6')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#2d4060')}
            />
          </div>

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
              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-colors"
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
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-colors"
              style={{ backgroundColor: '#1e2d4a', border: '1px solid #2d4060', color: 'white' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#14B8A6')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#2d4060')}
            />
            <p className="text-xs mt-1" style={{ color: '#64748b' }}>At least 8 characters</p>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg px-4 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60 mt-2"
            style={{ backgroundColor: '#14B8A6' }}
          >
            {pending ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: '#94a3b8' }}>
          Already have an account?{' '}
          <Link href="/login" className="font-medium" style={{ color: '#14B8A6' }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
