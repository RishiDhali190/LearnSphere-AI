'use client'

import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import Button from '@/components/Button'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  citations?: string[]
}

export default function ChatPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const params = useParams()
  const documentId = params.documentId as string

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [documentTitle, setDocumentTitle] = useState('')
  const [sessionId, setSessionId] = useState<string>('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!session) {
      router.push('/auth/login')
    }
  }, [session, router])

  // Scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Fetch document info
  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const response = await fetch(`/api/documents`)
        if (response.ok) {
          const docs = await response.json()
          const doc = docs.find((d: any) => d.id === documentId)
          if (doc) {
            setDocumentTitle(doc.title)
          }
        }
      } catch (error) {
        console.error('Error fetching document:', error)
      }
    }

    if (documentId) {
      fetchDocument()
    }
  }, [documentId])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim() || loading) {
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          documentId,
          sessionId,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      const data = await response.json()

      setSessionId(data.sessionId)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        citations: data.citations,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return null
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-dark via-slate-900 to-dark">
      {/* Header */}
      <header className="bg-dark/50 backdrop-blur border-b border-slate-700 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">{documentTitle || 'Chat'}</h1>
          <p className="text-gray-400 text-sm">Ask questions about your material</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm">Summarize</Button>
          <Button variant="secondary" size="sm">Quiz</Button>
          <button
            onClick={() => router.push('/dashboard')}
            className="text-gray-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-xl font-semibold mb-2">Start Your Learning Journey</p>
              <p className="text-gray-400 max-w-md">
                Ask me anything about your study material. I'll provide answers with citations from your document.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl rounded-lg p-4 ${
                msg.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-slate-800 border border-slate-700 text-gray-100'
              }`}
            >
              <p className="leading-relaxed">{msg.content}</p>
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-600">
                  <p className="text-xs text-gray-400 mb-2">Sources:</p>
                  {msg.citations.map((citation, idx) => (
                    <p key={idx} className="text-xs text-gray-400 line-clamp-2">
                      • {citation}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-dark/50 backdrop-blur border-t border-slate-700 px-6 py-6">
        <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
            disabled={loading}
          />
          <Button
            type="submit"
            variant="primary"
            disabled={!input.trim() || loading}
          >
            Send
          </Button>
        </form>
        <p className="text-xs text-gray-500 mt-2 text-center">
          LearnSphere AI • Providing accurate answers based on your materials
        </p>
      </div>
    </div>
  )
}
