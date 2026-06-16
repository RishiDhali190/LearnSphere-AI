'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Button from '@/components/Button'

export default function UploadPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!session) {
    return null
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!file) {
      setError('Please select a file')
      return
    }

    // Check file type
    if (!file.type.includes('pdf') && !file.type.includes('text')) {
      setError('Only PDF and text files are allowed')
      return
    }

    // Check file size (50MB)
    if (file.size > 52428800) {
      setError('File size must be less than 50MB')
      return
    }

    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Upload failed')
      }

      await response.json()
      setSuccess('File uploaded successfully!')
      setFile(null)

      // Reset form and redirect after a short delay
      setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
    } catch (err: any) {
      setError(err.message || 'An error occurred during upload')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark">
      {/* Header */}
      <header className="bg-dark/50 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold">Upload Learning Material</h1>
          <p className="text-gray-400">Upload PDFs or text documents to start learning</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* File Upload Area */}
            <div>
              <label className="block text-lg font-semibold mb-4">Select File</label>
              <div className="relative">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.txt,.doc,.docx"
                  className="hidden"
                  id="file-input"
                />
                <label
                  htmlFor="file-input"
                  className="flex flex-col items-center justify-center w-full border-2 border-dashed border-slate-600 rounded-lg p-12 cursor-pointer hover:border-primary transition"
                >
                  <div className="text-center">
                    <div className="text-5xl mb-4">📄</div>
                    <p className="text-lg font-medium mb-2">
                      {file ? file.name : 'Drag and drop your file here'}
                    </p>
                    <p className="text-gray-400">or click to select</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Supported: PDF, TXT (Max 50MB)
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* File Info */}
            {file && (
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{file.name}</p>
                    <p className="text-sm text-gray-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="text-gray-400 hover:text-white transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-400/10 border border-red-400/20 rounded-lg p-4 text-red-400">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-400/10 border border-green-400/20 rounded-lg p-4 text-green-400">
                {success}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={!file || loading}
                className="flex-1"
              >
                {loading ? 'Uploading...' : 'Upload Document'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => router.back()}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            {/* Info Box */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <h3 className="font-semibold mb-3 text-primary">What happens next?</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✓ Your document will be processed and indexed</li>
                <li>✓ You can start chatting about the content immediately</li>
                <li>✓ AI will generate summaries and quizzes</li>
                <li>✓ Your progress will be tracked automatically</li>
              </ul>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
