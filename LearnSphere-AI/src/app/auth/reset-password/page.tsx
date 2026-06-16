'use client'

import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/Button'

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [success, setSuccess] = useState(false)

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-8">
            <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
            <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded p-3 mb-6">
              Invalid or missing reset token. Please request a new password reset link.
            </div>
            <Link href="/auth/forgot-password" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Request Password Reset
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setErrors([])

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.errors && Array.isArray(data.errors)) {
          setErrors(data.errors)
        }
        setError(data.message || 'Password reset failed')
        return
      }

      setSuccess(true)
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-8">
          <h1 className="text-3xl font-bold mb-2">Set New Password</h1>
          <p className="text-gray-400 mb-8">Enter your new password to reset your account</p>

          {success ? (
            <div className="text-center py-8">
              <div className="text-green-400 text-4xl mb-4">✓</div>
              <div className="text-green-400 text-lg font-semibold mb-2">Password Reset Successful!</div>
              <p className="text-gray-400 mb-6">Your password has been reset. You can now log in with your new password.</p>
              <p className="text-gray-500 text-sm">Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
                  required
                />
                <p className="text-xs text-gray-400 mt-2">
                  Password must be 8+ chars with uppercase, lowercase, number, and special character
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
                  required
                />
              </div>

              {error && (
                <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded p-3">
                  {error}
                </div>
              )}

              {errors.length > 0 && (
                <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded p-3">
                  <ul className="list-disc list-inside space-y-1">
                    {errors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </Button>
            </form>
          )}

          {!success && (
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Remember your password?{' '}
                <Link href="/auth/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
