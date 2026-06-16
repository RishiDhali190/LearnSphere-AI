'use client'

const features = [
  {
    id: 1,
    title: 'AI Chat with Materials',
    description: 'Upload PDFs and ask questions directly from your study content',
    icon: '💬',
  },
  {
    id: 2,
    title: 'Smart Summarization',
    description: 'Generate concise summaries at chapter, topic, or document level',
    icon: '📝',
  },
  {
    id: 3,
    title: 'Quiz Generator',
    description: 'Create MCQ, True/False, and short-answer assessments automatically',
    icon: '❓',
  },
  {
    id: 4,
    title: 'Smart Search',
    description: 'Semantic search across documents for instant information retrieval',
    icon: '🔍',
  },
  {
    id: 5,
    title: 'Progress Tracking',
    description: 'Monitor study sessions, completed quizzes, and learning milestones',
    icon: '📊',
  },
  {
    id: 6,
    title: 'Personalized Recommendations',
    description: 'Get AI-suggested revision topics based on quiz performance',
    icon: '⭐',
  },
]

export default function FeaturesGrid() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
        <p className="text-xl text-gray-400">Everything you need to study smarter</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="group bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-8 hover:border-primary/50 transition duration-300"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition">
              {feature.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
