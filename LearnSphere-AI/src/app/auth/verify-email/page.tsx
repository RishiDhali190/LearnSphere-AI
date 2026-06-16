'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/Button'

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const email = searchParams.get('email')

  const [loading, setLoading] = useState(!!token) // Auto-verify if token in URL
  const [status, setStatus] = useState<'pending' | 'success' | 'error' | 'expired'>('pending')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!token) return

    // Auto-verify if token is in URL
    verifyEmail(token)
  }, [token])

  const verifyEmail = async (verificationToken: string) => {
    try {
      setLoading(true)
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: verificationToken }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage(data.message)
        // Redirect to login after 2 seconds
        setTimeout(() => {
          router.push('/auth/login')
        }, 2000)
      } else {
        if (data.status === 'expired') {
          setStatus('expired')
          setMessage(data.message)
        } else {
          setStatus('error')
          setMessage(data.message || 'Verification failed')
        }
      }
    } catch (err) {
      setStatus('error')
      setMessage('An error occurred during verification')
    } finally {
      setLoading(false)
    }
  }

  const handleManualVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const manualToken = formData.get('token') as string

    if (!manualToken) {
      setMessage('Please enter the verification token')
      return
    }

    await verifyEmail(manualToken)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-8">
          <h1 className="text-3xl font-bold mb-2">Verify Email</h1>
          <p className="text-gray-400 mb-8">Confirm your email to activate your account</p>

          {loading && (
            <div className="text-center py-8">
              <div className="inline-block">
                <div className="w-8 h-8 border-4 border-slate-700 border-t-primary rounded-full animate-spin"></div>
              </div>
              <p className="text-gray-400 mt-4">Verifying your email...</p>
            </div>
          )}

          {status === 'success' && (
            <div className="text-center py-8">
              <div className="text-green-400 text-4xl mb-4">✓</div>
              <div className="text-green-400 text-lg font-semibold mb-2">Email Verified!</div>
              <p className="text-gray-400 mb-6">{message}</p>
              <p className="text-gray-500 text-sm">Redirecting to login...</p>
            </div>
          )}

          {status === 'expired' && (
            <div className="py-8">
              <div className="text-yellow-400 text-4xl mb-4 text-center">⏰</div>
              <div className="text-yellow-400 text-lg font-semibold mb-2">Link Expired</div>
              <p className="text-gray-400 mb-6">{message}</p>
              <div className="space-y-4">
                <Link href="/auth/signup">
                  <Button variant="primary" size="lg" className="w-full">
                    Create New Account
                  </Button>
                </Link>
                <p className="text-center text-gray-500 text-sm">Or request a new verification email</p>
              </div>
            </div>
          )}

          {status === 'error' && !loading && (
            <div className="py-8">
              <div className="text-red-400 text-4xl mb-4 text-center">✕</div>
              <div className="text-red-400 text-lg font-semibold mb-2">Verification Failed</div>
              <p className="text-gray-400 mb-6">{message}</p>

              <form onSubmit={handleManualVerify} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Or paste your token here</label>
                  <input
                    type="text"
                    name="token"
                    placeholder="Verification token"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Verify Token
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400 mb-3">
                  <Link href="/auth/signup" className="text-primary hover:underline">
                    Create a new account
                  </Link>
                </p>
                <p className="text-gray-400">
                  Already verified?{' '}
                  <Link href="/auth/login" className="text-primary hover:underline">
                    Go to login
                  </Link>
                </p>
              </div>
            </div>
          )}

          {status === 'pending' && !loading && (
            <div className="py-8">
              <p className="text-gray-400 mb-6">
                {email ? (
                  <>
                    A verification link has been sent to <strong>{email}</strong>. Check your email and click the link to verify your account.
                  </>
                ) : (
                  'Check your email for a verification link and click it to verify your account.'
                )}
              </p>

              <form onSubmit={handleManualVerify} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Or paste your token here</label>
                  <input
                    type="text"
                    name="token"
                    placeholder="Verification token from email"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Verify
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400">
                  <Link href="/auth/login" className="text-primary hover:underline">
                    Already verified? Go to login
                  </Link>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
