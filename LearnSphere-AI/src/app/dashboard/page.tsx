'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Button from '@/components/Button'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user?.email) {
      fetchDocuments()
    }
  }, [session])

  const fetchDocuments = async () => {
    try {
      const response = await fetch('/api/documents')
      if (response.ok) {
        const data = await response.json()
        setDocuments(data)
      }
    } catch (error) {
      console.error('Error fetching documents:', error)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return <div className="min-h-screen bg-dark flex items-center justify-center">Loading...</div>
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark">
      {/* Header */}
      <header className="bg-dark/50 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {session.user?.name}</h1>
            <p className="text-gray-400">Manage your learning materials and track progress</p>
          </div>
          <Link href="/dashboard/upload">
            <Button variant="primary">Upload Material</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">Documents</p>
            <p className="text-3xl font-bold">{documents.length}</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">Chat Sessions</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">Quizzes Taken</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">Avg Score</p>
            <p className="text-3xl font-bold">-</p>
          </div>
        </div>

        {/* Documents Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Your Materials</h2>
          {documents.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc: any) => (
                <Link key={doc.id} href={`/dashboard/chat/${doc.id}`}>
                  <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 hover:border-primary/50 transition cursor-pointer group">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4">
                      {doc.fileSize} bytes • {new Date(doc.uploadedAt).toLocaleDateString()}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="primary" size="sm">Chat</Button>
                      <Button variant="secondary" size="sm">Quiz</Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-12 text-center">
              <p className="text-gray-400 mb-6">No materials uploaded yet</p>
              <Link href="/dashboard/upload">
                <Button variant="primary">Upload Your First Material</Button>
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
