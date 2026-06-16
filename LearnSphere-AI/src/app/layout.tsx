import type { Metadata, Viewport } from 'next'
import './globals.css'
import Providers from './providers'

export const metadata: Metadata = {
  title: 'LearnSphere AI - Personalized Learning Platform',
  description: 'AI-powered educational platform for students to learn efficiently',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
