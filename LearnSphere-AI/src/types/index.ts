// User Types
export interface User {
  id: string
  name?: string
  email: string
  image?: string
  createdAt: Date
}

// Document Types
export interface Document {
  id: string
  userId: string
  title: string
  fileName: string
  fileUrl: string
  fileSize: number
  fileType: string
  content?: string
  summary?: string
  uploadedAt: Date
}

export interface DocumentChunk {
  id: string
  documentId: string
  content: string
  chunkIndex: number
  startPage?: number
  endPage?: number
  embedding?: number[]
}

// Chat Types
export interface ChatSession {
  id: string
  userId: string
  documentId: string
  title: string
  createdAt: Date
  messages?: Message[]
}

export interface Message {
  id: string
  sessionId: string
  role: 'user' | 'assistant'
  content: string
  citations?: string[]
  createdAt: Date
}

// Quiz Types
export interface Quiz {
  id: string
  userId: string
  documentId: string
  title: string
  description?: string
  questions?: Question[]
  attempts?: QuizAttempt[]
  createdAt: Date
}

export interface Question {
  id: string
  quizId: string
  type: 'mcq' | 'truefalse' | 'shortanswer'
  questionText: string
  options?: string[]
  correctAnswer: string
  explanation?: string
  order: number
}

export interface QuizAttempt {
  id: string
  userId: string
  quizId: string
  score: number
  totalQuestions: number
  correctAnswers: number
  responses: any[]
  startedAt: Date
  completedAt: Date
}

// Learning Progress Types
export interface LearningProgress {
  id: string
  userId: string
  documentsReviewed: number
  totalChatMessages: number
  quizzesCompleted: number
  averageQuizScore: number
  studyStreak: number
  lastActivityAt: Date
}

// Recommendation Types
export interface Recommendation {
  id: string
  userId: string
  topic: string
  reason: string
  priority: 'high' | 'medium' | 'low'
  createdAt: Date
  completedAt?: Date
}

// API Response Types
export interface ApiResponse<T = any> {
  status: 'success' | 'error'
  data?: T
  message?: string
  error?: string
}

// Search Types
export interface SearchResult {
  id: string
  content: string
  score: number
  source?: string
}

// AI Response Types
export interface AIResponse {
  message: string
  citations: string[]
  sessionId: string
}

export interface QuizResponse {
  quizId: string
  title: string
  questionCount: number
  questions: Question[]
}

export interface QuizSubmissionResponse {
  attemptId: string
  score: string
  correctAnswers: number
  totalQuestions: number
  recommendations: string[]
}
