'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import FeaturesGrid from '@/components/FeaturesGrid'
import Footer from '@/components/Footer'

export default function Home() {
  const { data: session } = useSession()

  if (session) {
    redirect('/dashboard')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark">
      <Header />
      <HeroSection />
      <FeaturesGrid />
      <Footer />
    </main>
  )
}
