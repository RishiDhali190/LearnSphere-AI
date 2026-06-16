import Link from 'next/link'
import Button from './Button'

export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Learn Smarter with <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI-Powered</span> Assistance
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed">
            Transform your study materials into interactive conversations. Upload PDFs, ask questions, generate quizzes, and get personalized learning paths - all powered by advanced AI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/auth/signup">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start Learning Now
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Features
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-8 border-t border-slate-700">
            <div>
              <p className="text-3xl font-bold text-primary">10K+</p>
              <p className="text-gray-400">Active Students</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">50K+</p>
              <p className="text-gray-400">Documents Processed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">4.9★</p>
              <p className="text-gray-400">User Rating</p>
            </div>
          </div>
        </div>

        <div className="relative h-96 md:h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl"></div>
          <div className="relative bg-slate-900/50 backdrop-blur rounded-2xl p-8 border border-slate-700 h-full flex flex-col justify-center">
            <div className="space-y-4">
              <div className="bg-slate-800 rounded-lg p-4">
                <p className="text-sm text-gray-400">Q: What is photosynthesis?</p>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
                <p className="text-sm text-gray-300">A: Photosynthesis is a process where plants convert light energy into chemical energy...</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-4">
                <p className="text-sm text-gray-400">Generate a quiz on this topic</p>
              </div>
              <div className="bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                <p className="text-sm text-gray-300">✓ Quiz generated with 10 questions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
