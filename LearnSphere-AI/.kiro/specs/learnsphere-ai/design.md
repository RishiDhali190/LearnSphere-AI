# LearnSphere AI - Technical Design Document

## Overview

LearnSphere AI is an intelligent educational platform that transforms learning through AI-powered document analysis, personalized assistance, and adaptive assessment. The system combines Retrieval-Augmented Generation (RAG), semantic search, and machine learning to create a comprehensive learning ecosystem that adapts to individual student needs.

### Core Value Proposition
- **Semantic Understanding**: Beyond keyword matching, the platform understands context and meaning
- **Adaptive Learning**: Explanations and content adjust to proficiency levels
- **Citation-Based Learning**: All AI responses are grounded in source materials
- **Comprehensive Progress Tracking**: Visualize learning journey with actionable insights
- **Institutional Support**: Scalable architecture for individual learners and educational institutions

### Architecture Principles
1. **Separation of Concerns**: Clear layers (frontend, API, business logic, data access)
2. **Scalability**: Stateless design enabling horizontal scaling
3. **Security First**: Encryption at rest/transit, RBAC, compliance-ready
4. **Performance Optimized**: Sub-3-second response times via caching and async processing
5. **Reliability**: Failover mechanisms and error recovery

---

## System Architecture

### High-Level Architecture Diagram

```
┌────────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                              │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Web App (Next.js + React)                              │  │
│  │ - Landing Page | Auth Pages | Dashboard                │  │
│  │ - Document Upload | Chat Interface | Quiz              │  │
│  │ - Progress Dashboard | Settings                        │  │
│  └─────────────────────────────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────┤
│                  API GATEWAY LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Next.js API Routes (Serverless Functions)               │ │
│  │ - Authentication (/api/auth/*)                          │ │
│  │ - Document Management (/api/documents/*)                │ │
│  │ - Chat & Query (/api/chat)                              │ │
│  │ - Quiz Operations (/api/quiz/*)                         │ │
│  │ - Summarization (/api/summarize)                        │ │
│  │ - Analytics (/api/analytics)                            │ │
│  └──────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────┤
│              BUSINESS LOGIC LAYER                              │
│  ┌──────────────────┐  ┌──────────────────────────────┐      │
│  │ RAG Pipeline     │  │ Processing Services         │      │
│  │ - Embedding Mgmt │  │ - Quiz Generator            │      │
│  │ - Vector Search  │  │ - Summarization Engine      │      │
│  │ - Citation Ext   │  │ - Progress Calculator       │      │
│  │ - Context Build  │  │ - Recommendation Engine     │      │
│  └──────────────────┘  └──────────────────────────────┘      │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ AI Integration Layer                                     │ │
│  │ - LLM Interface (Gemini Primary, Groq Fallback)         │ │
│  │ - Embedding Service (Google Generative AI)              │ │
│  │ - Response Streaming & Caching                          │ │
│  └──────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────┤
│              DATA ACCESS LAYER (Prisma ORM)                    │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ - User Management                                        │ │
│  │ - Document & Content Management                         │ │
│  │ - Session & Conversation History                        │ │
│  │ - Quiz & Assessment Data                                │ │
│  │ - Progress & Analytics                                  │ │
│  └──────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────┤
│                  DATA LAYER                                    │
│  ┌──────────────────────────┐  ┌──────────────────────────┐  │
│  │ PostgreSQL Database      │  │ Vector Store (pgvector)  │  │
│  │ - Relational Data        │  │ - Embeddings (768-dim)   │  │
│  │ - ACID Compliance        │  │ - Semantic Search        │  │
│  │ - Connection Pooling     │  │ - Similarity Queries     │  │
│  │ - Backups & Replication  │  │ - Indexing               │  │
│  └──────────────────────────┘  └──────────────────────────┘  │
│  ┌──────────────────────────┐  ┌──────────────────────────┐  │
│  │ File Storage (Vercel)    │  │ Cache Layer (In-Memory)  │  │
│  │ - Encrypted Uploads      │  │ - Query Cache            │  │
│  │ - CDN Distribution       │  │ - Embedding Cache        │  │
│  │ - Secure Access          │  │ - Session Cache          │  │
│  └──────────────────────────┘  └──────────────────────────┘  │
├────────────────────────────────────────────────────────────────┤
│              EXTERNAL SERVICES                                 │
│  ┌──────────────────────┐  ┌──────────────────────────────┐  │
│  │ Google Gemini API    │  │ Groq API (Fallback)         │  │
│  │ - Text Generation    │  │ - Fast LLM Inference        │  │
│  │ - Embeddings         │  │ - Redundancy                │  │
│  │ - Vision (Future)    │  │ - Cost Optimization         │  │
│  └──────────────────────┘  └──────────────────────────────┘  │
│  ┌──────────────────────┐  ┌──────────────────────────────┐  │
│  │ Email Service        │  │ Monitoring & Analytics      │  │
│  │ - Auth Emails        │  │ - Error Tracking            │  │
│  │ - Notifications      │  │ - Performance Metrics       │  │
│  │ - Verification       │  │ - User Analytics            │  │
│  └──────────────────────┘  └──────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

### Technology Stack

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Frontend Framework** | Next.js 14 | Server-side rendering, API routes, optimal performance |
| **UI Library** | React 18 | Component-based, large ecosystem, proven stability |
| **Styling** | Tailwind CSS | Utility-first, responsive design, rapid development |
| **Type Safety** | TypeScript | Runtime error prevention, developer experience |
| **Authentication** | NextAuth.js | Session management, OAuth support, secure tokens |
| **ORM** | Prisma | Type-safe, database agnostic, excellent DX |
| **Database** | PostgreSQL | Relational data, ACID, proven scalability |
| **Vector Store** | pgvector | Native PostgreSQL integration, no additional infrastructure |
| **AI/LLM** | Google Gemini + Groq | High-quality responses, Vercel SDK integration |
| **Embeddings** | Google Generative AI | 768-dimensional vectors, fast computation |
| **File Storage** | Vercel Blob | Serverless, encrypted, CDN-backed |
| **Form Validation** | Zod + React Hook Form | Type-safe, declarative, excellent UX |
| **Password Security** | bcryptjs | Industry standard, configurable rounds |
| **HTTP Client** | Axios | Intercept, retry logic, error handling |

---

## Component Design and Data Models

### Frontend Architecture

```
src/app/
├── (public)                    # Public pages
│   ├── page.tsx               # Landing page
│   ├── auth/
│   │   ├── login/page.tsx     # Login interface
│   │   └── signup/page.tsx    # Registration interface
│   └── layout.tsx             # Public layout
│
├── (dashboard)                # Protected pages
│   ├── dashboard/
│   │   ├── page.tsx           # Main dashboard
│   │   ├── upload/page.tsx    # Document upload
│   │   ├── chat/
│   │   │   └── [documentId]/page.tsx  # Chat interface
│   │   ├── quiz/
│   │   │   ├── page.tsx       # Quiz selection
│   │   │   └── [quizId]/page.tsx     # Quiz interface
│   │   └── progress/page.tsx  # Progress tracking
│   └── layout.tsx             # Dashboard layout
│
├── api/
│   ├── auth/
│   │   ├── [...nextauth]/route.ts     # NextAuth configuration
│   │   ├── signup/route.ts            # Registration handler
│   │   ├── login/route.ts             # Login handler
│   │   └── verify-email/route.ts      # Email verification
│   │
│   ├── documents/
│   │   ├── route.ts                   # GET/POST documents
│   │   ├── upload/route.ts            # File upload handler
│   │   ├── [documentId]/route.ts      # Get/delete specific document
│   │   └── [documentId]/chunks/route.ts  # Retrieve document chunks
│   │
│   ├── chat/
│   │   ├── route.ts                   # Send message, get response
│   │   └── sessions/route.ts          # Session management
│   │
│   ├── quiz/
│   │   ├── route.ts                   # Generate quiz
│   │   ├── [quizId]/route.ts          # Get quiz details
│   │   └── submit/route.ts            # Submit answers
│   │
│   ├── summarize/
│   │   ├── route.ts                   # Generate summary
│   │   └── [summaryId]/route.ts       # Retrieve cached summary
│   │
│   ├── progress/
│   │   ├── route.ts                   # Get progress data
│   │   └── recommendations/route.ts   # Get recommendations
│   │
│   └── health/route.ts                # Health check endpoint
│
├── globals.css                 # Global styles
├── layout.tsx                  # Root layout wrapper
└── providers.tsx               # Context providers

src/components/
├── Layout/
│   ├── Header.tsx             # Navigation, user menu
│   ├── Sidebar.tsx            # Dashboard navigation
│   └── Footer.tsx             # Footer
│
├── Auth/
│   ├── LoginForm.tsx          # Login form component
│   ├── SignupForm.tsx         # Registration form
│   └── ProtectedRoute.tsx     # Route protection
│
├── Document/
│   ├── DocumentUpload.tsx     # File upload with progress
│   ├── DocumentList.tsx       # List of documents
│   ├── DocumentPreview.tsx    # Document viewer
│   └── DocumentChunks.tsx     # Chunk browser
│
├── Chat/
│   ├── ChatInterface.tsx      # Main chat component
│   ├── MessageList.tsx        # Message display
│   ├── MessageInput.tsx       # Input with send button
│   ├── Citations.tsx          # Citation display
│   └── ConversationHistory.tsx # Session history
│
├── Quiz/
│   ├── QuizGenerator.tsx      # Quiz creation interface
│   ├── QuestionDisplay.tsx    # Question renderer
│   ├── MCQOption.tsx          # MCQ radio buttons
│   ├── ShortAnswerInput.tsx   # Text answer input
│   └── QuizResults.tsx        # Results display
│
├── Progress/
│   ├── ProgressDashboard.tsx  # Main progress view
│   ├── StatsCards.tsx         # KPI cards (total time, quizzes, etc.)
│   ├── ActivityHeatmap.tsx    # Calendar view of activities
│   ├── PerformanceChart.tsx   # Score trends graph
│   ├── StreakTracker.tsx      # Study streak visualization
│   └── Milestones.tsx         # Achievement display
│
├── Recommendations/
│   ├── RecommendationList.tsx # Display recommendations
│   ├── RecommendationCard.tsx # Individual recommendation
│   └── WeakAreaAnalysis.tsx   # Weak area breakdown
│
├── Common/
│   ├── Button.tsx             # Reusable button
│   ├── Card.tsx               # Card container
│   ├── Modal.tsx              # Modal dialog
│   ├── Loader.tsx             # Loading spinner
│   ├── Alert.tsx              # Alert messages
│   ├── Input.tsx              # Form input
│   └── Badge.tsx              # Status badges
```

### Core Data Models

```typescript
// User Model - Complete User Profile
interface User {
  id: string;                    // CUID
  email: string;                 // Unique, lowercase
  name: string;                  // Display name
  passwordHash: string;          // bcrypt(password, rounds=10)
  image?: string;                // Profile picture URL
  emailVerified: boolean;        // Email verification status
  mfaEnabled: boolean;           // MFA setting
  mfaSecret?: string;            // Encrypted MFA secret
  role: "student" | "teacher" | "admin";
  preferences: {
    theme: "light" | "dark";
    language: string;
    notificationPreferences: {
      email: boolean;
      inApp: boolean;
      frequency: "immediate" | "daily" | "weekly";
    };
  };
  createdAt: DateTime;
  updatedAt: DateTime;
  lastLoginAt?: DateTime;
  loginAttempts: number;         // For brute force protection
  lockoutUntil?: DateTime;       // Account lockout timestamp
}

// Document Model - Educational Materials
interface Document {
  id: string;
  userId: string;                // Owner
  title: string;                 // Document name
  fileName: string;              // Original filename
  fileUrl: string;               // Vercel Blob URL
  fileSize: number;              // Bytes
  fileType: "pdf" | "docx" | "txt";
  content?: string;              // Full text (for quick access)
  summary?: string;              // AI-generated summary
  structure: {
    chapters: Chapter[];         // Hierarchical structure
    totalPages?: number;
  };
  accessLevel: "private" | "shared" | "public";
  sharedWith?: string[];         // User IDs with access
  uploadedAt: DateTime;
  updatedAt: DateTime;
  aiProcessingStatus: "pending" | "processing" | "complete" | "failed";
}

// Document Chunk Model - Indexed Content for RAG
interface DocumentChunk {
  id: string;
  documentId: string;
  content: string;               // Text content (1000 char window)
  chunkIndex: number;            // Position in document
  startPage?: number;
  endPage?: number;
  sectionTitle?: string;         // Chapter/section reference
  embedding: number[];           // 768-dimensional vector
  metadata: {
    source: string;
    confidence: number;           // Quality score
  };
  createdAt: DateTime;
}

// Chat Session Model - Conversation Context
interface ChatSession {
  id: string;
  userId: string;
  documentIds: string[];         // Multiple documents per session
  title: string;                 // Session name
  context: {
    proficiencyLevel: "beginner" | "intermediate" | "advanced";
    messageCount: number;
    lastMessageAt: DateTime;
  };
  createdAt: DateTime;
  updatedAt: DateTime;
}

// Message Model - Conversation History
interface Message {
  id: string;
  sessionId: string;
  role: "user" | "assistant";
  content: string;
  citations: {
    documentId: string;
    documentName: string;
    sectionTitle?: string;
    pageNumber?: number;
    relevanceScore: number;
    chunkId: string;
  }[];
  metadata: {
    tokenCount: number;
    responseTime: number;         // ms
    llmProvider: "gemini" | "groq";
  };
  createdAt: DateTime;
}

// Quiz Model - Assessment
interface Quiz {
  id: string;
  userId: string;
  documentIds: string[];
  title: string;
  description?: string;
  settings: {
    numberOfQuestions: number;   // 5-50
    difficulty: "balanced" | "easy" | "medium" | "hard";
    questionTypes: string[];     // mcq, truefalse, shortanswer
    timeLimit?: number;          // Minutes
    passingScore: number;        // Percentage
  };
  questions: Question[];
  createdAt: DateTime;
}

// Question Model - Assessment Items
interface Question {
  id: string;
  quizId: string;
  type: "mcq" | "truefalse" | "shortanswer";
  questionText: string;
  options?: string[];            // For MCQ/true-false
  correctAnswer: string;
  explanation?: string;
  difficulty: "easy" | "medium" | "hard";
  sourceChunkId?: string;        // Original content
  order: number;
}

// Quiz Attempt Model - Tracking
interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  responses: {
    questionId: string;
    selectedAnswer: string;
    isCorrect: boolean;
    timeSpent: number;           // Seconds
  }[];
  score: number;                 // Percentage
  totalQuestions: number;
  correctAnswers: number;
  startedAt: DateTime;
  completedAt: DateTime;
  timeTaken: number;             // Seconds
}

// Learning Progress Model - Aggregated Metrics
interface LearningProgress {
  id: string;
  userId: string;
  stats: {
    documentsReviewed: number;
    totalChatSessions: number;
    totalChatMessages: number;
    quizzesAttempted: number;
    quizzesCompleted: number;
    averageQuizScore: number;
    totalStudyTime: number;      // Minutes
  };
  streaks: {
    currentStreak: number;       // Days
    longestStreak: number;
    lastActivityDate: DateTime;
  };
  milestones: {
    achieved: string[];
    nextMilestone: string;
  };
  topicsStudied: {
    topic: string;
    lastReviewedAt: DateTime;
    proficiencyScore: number;    // 0-100
  }[];
  updatedAt: DateTime;
}

// Recommendation Model - Personalized Suggestions
interface Recommendation {
  id: string;
  userId: string;
  type: "review" | "practice" | "retry" | "explore";
  topic: string;
  reason: string;               // Why recommended
  priority: "high" | "medium" | "low";
  targetPercentage?: number;    // Goal score
  suggestedResources: {
    resourceId: string;
    resourceType: "document_section" | "quiz" | "related_topic";
    title: string;
  }[];
  status: "active" | "completed" | "dismissed";
  createdAt: DateTime;
  completedAt?: DateTime;
}
```


---

## API Design and Integration Points

### Authentication APIs

```typescript
// POST /api/auth/signup
Request: {
  email: string;
  password: string;              // Min 8 chars, complexity rules
  name: string;
}
Response: {
  status: "success";
  data: {
    user: { id, email, name };
    verificationEmailSent: boolean;
  };
}

// POST /api/auth/login
Request: {
  email: string;
  password: string;
}
Response: {
  status: "success";
  data: {
    user: { id, email, name, role };
    token: string;               // JWT
    expiresIn: number;           // Seconds
  };
}

// POST /api/auth/verify-email
Request: {
  token: string;                 // From email link
}
Response: {
  status: "success" | "expired" | "invalid";
}

// POST /api/auth/password-reset-request
Request: { email: string }
Response: { status: "success" | "user_not_found" }

// POST /api/auth/password-reset
Request: {
  token: string;
  newPassword: string;
}
Response: { status: "success" | "invalid_token" | "expired" }
```

### Document Management APIs

```typescript
// GET /api/documents
Response: {
  documents: {
    id: string;
    title: string;
    fileSize: number;
    uploadedAt: DateTime;
    processingStatus: string;
  }[];
}

// POST /api/documents/upload
Request: FormData {
  file: File;                    // PDF, max 50MB
}
Response: {
  status: "success" | "error";
  data?: {
    documentId: string;
    processingProgress: 0-100;
  };
}

// GET /api/documents/[documentId]
Response: {
  document: {
    id: string;
    title: string;
    content: string;
    structure: { chapters: [...] };
    chunksCount: number;
  };
}

// DELETE /api/documents/[documentId]
Response: { status: "success" | "not_found" }

// GET /api/documents/[documentId]/chunks
Query: { pageNumber?: number, pageSize?: number }
Response: {
  chunks: {
    id: string;
    content: string;
    pageNumber: number;
  }[];
  total: number;
}
```

### Chat APIs

```typescript
// POST /api/chat
Request: {
  sessionId?: string;            // Omit for new session
  message: string;
  documentIds?: string[];        // Scope search to documents
}
Response: {
  status: "success";
  data: {
    sessionId: string;
    response: string;
    citations: {
      documentId: string;
      documentName: string;
      sectionTitle: string;
      relevanceScore: number;
    }[];
    tokenUsage: {
      prompt: number;
      completion: number;
    };
  };
}

// GET /api/chat/sessions
Response: {
  sessions: {
    id: string;
    title: string;
    documentIds: string[];
    lastMessageAt: DateTime;
    messageCount: number;
  }[];
}

// GET /api/chat/sessions/[sessionId]
Response: {
  session: {
    id: string;
    title: string;
    messages: Message[];
  };
}
```

### Quiz APIs

```typescript
// POST /api/quiz
Request: {
  documentIds: string[];
  numberOfQuestions: number;     // 5-50
  difficulty: "balanced" | "easy" | "hard";
  questionTypes: string[];
}
Response: {
  quizId: string;
  questions: {
    id: string;
    questionText: string;
    type: string;
    options?: string[];
    order: number;
  }[];
}

// POST /api/quiz/submit
Request: {
  quizId: string;
  answers: {
    questionId: string;
    selectedAnswer: string;
  }[];
  timeTaken: number;             // Seconds
}
Response: {
  score: number;
  percentage: number;
  correctAnswers: number;
  totalQuestions: number;
  feedback: {
    questionId: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}
```

### Summarization APIs

```typescript
// POST /api/summarize
Request: {
  documentId: string;
  level: "document" | "chapter" | "topic";
  length: "short" | "medium" | "comprehensive";
  chunkIds?: string[];           // For topic-level
}
Response: {
  summaryId: string;
  content: string;
  keyTerms: string[];
  generatedAt: DateTime;
}

// GET /api/summarize/[summaryId]
Response: {
  content: string;
  keyTerms: string[];
  metadata: {
    sourceDocument: string;
    sourceChunks: number;
    generatedAt: DateTime;
  };
}
```

### Progress & Analytics APIs

```typescript
// GET /api/progress
Response: {
  stats: {
    documentsReviewed: number;
    totalStudyTime: number;      // Minutes
    quizzesCompleted: number;
    averageScore: number;
    currentStreak: number;
  };
  recentActivities: {
    type: "quiz" | "chat" | "document";
    timestamp: DateTime;
    details: string;
  }[];
}

// GET /api/progress/recommendations
Response: {
  recommendations: {
    id: string;
    topic: string;
    priority: "high" | "medium" | "low";
    reason: string;
    suggestedResources: {
      type: string;
      id: string;
      title: string;
    }[];
  }[];
}

// GET /api/progress/heatmap
Response: {
  activityByDate: {
    date: string;
    activityCount: number;
    minutesSpent: number;
  }[];
}
```

---

## RAG Pipeline Architecture

### Document Ingestion Flow

```
User Uploads PDF
    ↓
┌─────────────────────────────────┐
│ 1. Validation & Storage        │
│ - File format check (PDF)      │
│ - Size validation (max 50MB)   │
│ - Scan for malware            │
│ - Store to Vercel Blob (encrypted)
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 2. Text Extraction            │
│ - PDF → Plain text            │
│ - Extract metadata (title)    │
│ - Detect structure (TOC)      │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 3. Chunking Strategy          │
│ - Window size: 1000 chars      │
│ - Preserve sentence boundaries │
│ - Track chunk metadata (page#) │
│ - Overlap: 100 chars          │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 4. Embedding Generation        │
│ - Model: embedding-001        │
│ - Dimension: 768              │
│ - Batch process chunks        │
│ - Cache embeddings            │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 5. Vector Store (pgvector)    │
│ - Store embeddings in DB      │
│ - Create HNSW index           │
│ - Link to document metadata   │
│ - Optimize for similarity     │
└─────────────────────────────────┘
    ↓
Document Ready for Queries
```

### Query Processing Flow

```
User Query
    ↓
┌─────────────────────────────────┐
│ 1. Query Embedding            │
│ - Encode user question        │
│ - Same model as documents     │
│ - 768-dimensional vector      │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 2. Semantic Search (pgvector) │
│ - Cosine similarity search    │
│ - Threshold: 0.7 minimum     │
│ - Return top 5 chunks        │
│ - Include relevance scores   │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 3. Context Building           │
│ - Format retrieved chunks     │
│ - Add source attribution      │
│ - Compile system prompt       │
│ - Prioritize most relevant    │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 4. LLM Invocation (Gemini)    │
│ - Stream response             │
│ - Monitor token usage         │
│ - Handle errors/timeouts      │
│ - Fallback to Groq if needed  │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ 5. Post-Processing            │
│ - Extract citations           │
│ - Link to source chunks       │
│ - Format response             │
│ - Cache frequently asked Q&As │
└─────────────────────────────────┘
    ↓
Response to User with Citations
```

### Adaptive Explanation Engine

```
User Query → Proficiency Assessment
    ↓
┌──────────────────────────────────────┐
│ 1. Determine Proficiency Level      │
│ - Quiz history (avg score)          │
│ - Previous interactions (complexity) │
│ - Explicit user input              │
│ - Classification:                  │
│   • Beginner: 0-40%                │
│   • Intermediate: 40-70%           │
│   • Advanced: 70-100%              │
└──────────────────────────────────────┘
    ↓
┌──────────────────────────────────────┐
│ 2. Select Explanation Style         │
│ Beginner:                           │
│ - Simple vocabulary                │
│ - Define technical terms           │
│ - Use analogies                    │
│ - Provide multiple examples        │
│                                    │
│ Intermediate:                      │
│ - Standard terminology             │
│ - Balance examples & theory        │
│ - Contextual explanations         │
│                                    │
│ Advanced:                          │
│ - Technical terminology            │
│ - Focus on nuances & edge cases   │
│ - Assume foundational knowledge   │
└──────────────────────────────────────┘
    ↓
Response Tailored to Proficiency Level
```

---

## Performance Architecture

### Caching Strategy

```
┌─────────────────────────────────────────┐
│ Client-Side Caching (Browser)          │
├─────────────────────────────────────────┤
│ - Document list (5 min TTL)            │
│ - User profile (1 hour TTL)            │
│ - Chat history (session)               │
│ - Quiz results (permanent)             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Server-Side Caching (Memory)           │
├─────────────────────────────────────────┤
│ - Query embeddings (24 hours)          │
│ - Generated summaries (7 days)         │
│ - Quiz questions (7 days)              │
│ - Common responses (1 hour)            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Database Query Optimization           │
├─────────────────────────────────────────┤
│ - Connection pooling (10 connections)  │
│ - Query result caching (60 seconds)    │
│ - Index on: userId, documentId,       │
│   sessionId, embedding similarity     │
│ - Lazy load relationships             │
└─────────────────────────────────────────┘
```

### Response Time Targets

| Operation | Target | Implementation |
|-----------|--------|-----------------|
| Chat query response | < 3 sec | Streaming + caching |
| Semantic search | < 1 sec | Vector index + query cache |
| Quiz generation | < 2 sec | Batch processing + templates |
| Summary generation | < 2 sec | Model caching + chunking |
| Document upload processing | < 5 min | Background queue + webhooks |
| Page load | < 3 sec | Code splitting + lazy loading |

### Scalability Approach

```
Horizontal Scaling:
├─ Stateless API design (no server sessions)
├─ Load balancing via Vercel (automatic)
├─ Database connection pooling
├─ Async job queue for heavy operations
└─ CDN for static assets

Vertical Scaling:
├─ Database read replicas for analytics
├─ Redis for distributed caching (future)
├─ Dedicated vector database (future)
└─ Elasticsearch for full-text search (future)

Load Management:
├─ Request queuing during high traffic
├─ Rate limiting per user (100 req/min)
├─ API quota enforcement for external services
└─ Graceful degradation (simplified responses when overloaded)
```

---

## Security Architecture

### Authentication & Authorization

```
┌─────────────────────────────────────┐
│ 1. Registration                     │
├─────────────────────────────────────┤
│ - Email validation                  │
│ - Password complexity check         │
│  (8+ chars, uppercase, lowercase,  │
│   digit, special char)             │
│ - Hash: bcrypt(rounds=10)          │
│ - Create user record               │
│ - Send verification email          │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ 2. Email Verification              │
├─────────────────────────────────────┤
│ - Token expires in 24 hours        │
│ - Click link to verify             │
│ - Mark emailVerified = true        │
│ - Enable account                   │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ 3. Login with Brute Force Protection│
├─────────────────────────────────────┤
│ - Compare password (bcrypt)        │
│ - Track login attempts             │
│ - Lock after 5 failures in 15 min  │
│ - Account locked for 15 minutes    │
│ - Generate JWT token (24h expiry)  │
│ - Set secure httpOnly cookie       │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ 4. Session Management              │
├─────────────────────────────────────┤
│ - Store session in database        │
│ - Validate JWT on each request     │
│ - Refresh token before expiry      │
│ - Logout: invalidate session       │
└─────────────────────────────────────┘
```

### Data Protection

```
Data In Transit:
├─ HTTPS/TLS 1.2+ for all communication
├─ Certificate pinning (future)
├─ Secure WebSocket (wss://) for real-time
└─ Encrypted file uploads

Data At Rest:
├─ Database: AES-256 encryption for sensitive fields
├─ Files: Encrypted storage in Vercel Blob
├─ Secrets: Environment variables (never in code)
├─ Backups: Encrypted, separate region
└─ Deletion: Secure wipe (30 days retention for compliance)

Field-Level Encryption:
├─ Passwords: bcrypt hash (not reversible)
├─ MFA Secrets: AES-256 encrypted
├─ Auth Tokens: JWT (signed, not encrypted)
└─ PII: Encrypt sensitive user data (future)
```

### Access Control

```
Role-Based Access Control (RBAC):
├─ Student: 
│  ├─ View own documents
│  ├─ Create chat sessions
│  ├─ Take quizzes
│  └─ View own progress
│
├─ Teacher (Future):
│  ├─ Create/manage classrooms
│  ├─ Assign documents & quizzes
│  ├─ View class analytics
│  └─ Grade short answers
│
└─ Admin:
   ├─ User management
   ├─ Platform analytics
   ├─ Content moderation
   └─ System configuration

Row-Level Security:
├─ SQL: WHERE userId = current_user_id
├─ Prisma: Filter relations by user
├─ API: Verify ownership before operations
└─ Frontend: Hide features based on role
```

### Security Controls

```
Input Validation:
├─ File upload: Type + size validation
├─ Text input: Length limits, special char escaping
├─ API params: Schema validation (Zod)
└─ SQL: Parameterized queries (Prisma prevents injection)

Rate Limiting:
├─ Global: 1000 req/min per IP
├─ Per user: 100 req/min
├─ Per endpoint: Specific limits (e.g., auth: 5 req/min)
└─ LLM API: Queue to prevent quota exhaustion

Secrets Management:
├─ .env.local (never committed)
├─ Environment variables in production
├─ Rotate secrets quarterly
└─ No secrets in client-side code

Audit Logging:
├─ Login attempts (failed/success)
├─ Document access
├─ Data exports
├─ Admin actions
└─ API calls (rate limit exceeded)

GDPR/CCPA Compliance:
├─ User data export endpoint
├─ Account deletion (within 30 days)
├─ Privacy policy in UI
├─ Consent for email marketing
└─ Terms of service
```

---

## Error Handling & Resilience

### Error Handling Strategy

```typescript
// API Error Response Format
{
  status: "error",
  code: "ERROR_CODE",        // Machine-readable
  message: "User message",   // Human-readable
  details?: {
    field?: string;
    context?: string;
  };
  requestId: string;         // For debugging
}

// Error Categories
enum ErrorType {
  // 4xx Client Errors
  VALIDATION_ERROR = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  
  // 5xx Server Errors
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
  GATEWAY_TIMEOUT = 504,
}

// Specific Error Codes
INSUFFICIENT_PERMISSIONS
INVALID_DOCUMENT_FORMAT
FILE_TOO_LARGE
EMBEDDING_GENERATION_FAILED
LLM_SERVICE_UNAVAILABLE
DATABASE_CONNECTION_ERROR
INVALID_QUIZ_CONFIGURATION
```

### Resilience Patterns

```
Fallback Strategy:
├─ LLM Provider Failover
│  ├─ Primary: Google Gemini
│  ├─ Fallback: Groq
│  ├─ Timeout: 3 seconds
│  └─ Automatic retry: 3 attempts
│
├─ Database Connection
│  ├─ Connection pooling
│  ├─ Retry logic with exponential backoff
│  ├─ Read replicas for queries
│  └─ Circuit breaker for extended outage
│
└─ Vector Search
   ├─ Fallback to keyword search if semantic fails
   ├─ Cache frequently accessed results
   └─ Progressive degradation

Circuit Breaker Pattern:
├─ State: Closed → Open → Half-Open → Closed
├─ Thresholds:
│  ├─ Error rate: > 50%
│  ├─ Timeout: > 3 sec
│  ├─ Consecutive failures: > 5
│  └─ Open state duration: 60 seconds
└─ Actions:
   ├─ Open: Reject requests, use fallback
   ├─ Half-Open: Allow trial request
   └─ Closed: Normal operation

Graceful Degradation:
├─ Simplified responses when overloaded
├─ Disable optional features (e.g., citations)
├─ Queue long-running operations
└─ Display "service degraded" message
```

---

## Testing Strategy

### Unit Testing Approach

```
Core Business Logic:
├─ Embedding generation & similarity
├─ Quiz scoring & grading logic
├─ Proficiency level calculation
├─ Recommendation engine
└─ Cache invalidation

Test Framework: Jest/Vitest
Sample Test:
```typescript
describe("Quiz Grading", () => {
  test("calculates correct percentage", () => {
    const result = gradeQuiz({
      correctAnswers: 18,
      totalQuestions: 20,
    });
    expect(result.percentage).toBe(90);
  });

  test("classifies proficiency correctly", () => {
    expect(calculateProficiency(35)).toBe("beginner");
    expect(calculateProficiency(55)).toBe("intermediate");
    expect(calculateProficiency(80)).toBe("advanced");
  });
});
```

### Integration Testing

```
API Integration Tests:
├─ Authentication flow (signup → verify → login)
├─ Document upload → embedding → search
├─ Chat query → RAG pipeline → response
├─ Quiz generation → submission → grading
└─ Progress tracking → recommendations

Test Framework: Playwright/Jest
External Service Mocks:
├─ Mock Gemini API responses
├─ Mock pgvector search
├─ Mock file storage
└─ Mock email service
```

### End-to-End Testing

```
Critical User Flows:
├─ New user registration to first chat
├─ Document upload to quiz generation
├─ Quiz taking to progress update
├─ Search functionality
└─ Account settings management

Test Framework: Playwright/Cypress
Coverage:
├─ Desktop (1920px), Tablet (768px), Mobile (375px)
├─ Light/Dark themes
├─ Error states & recovery
└─ Performance (< 3 sec page load)
```

### Performance Testing

```
Load Testing:
├─ Target: 1000 concurrent users
├─ Measure: Response time, error rate
├─ Tool: Apache JMeter or similar
├─ SLA: p95 < 2 seconds for search

Stress Testing:
├─ Gradually increase load until failure
├─ Identify breaking points
├─ Test failover mechanisms
└─ Recovery process

Database Performance:
├─ Vector similarity queries: < 1 second
├─ Complex joins: < 200ms
├─ Bulk operations: indexed
└─ Connection pool: max 20 connections
```

---

## Monitoring & Observability

### Key Metrics

```
User Engagement:
├─ Daily Active Users (DAU)
├─ Monthly Active Users (MAU)
├─ Session duration
├─ Feature usage frequency
├─ Retention rate (7-day, 30-day)
└─ Churn rate

Product Performance:
├─ Chat response time (target: < 3s)
├─ Search latency (target: < 1s)
├─ Quiz generation time (target: < 2s)
├─ API error rate (target: < 0.5%)
├─ Page load time (target: < 3s)
└─ Backend uptime (target: 99.5%)

Business Metrics:
├─ Quiz completion rate
├─ Average quiz score
├─ Learning streak (users with 7+ day streaks)
├─ Progress milestone achievement
└─ Feature adoption rate

Cost Metrics:
├─ LLM API cost per user
├─ Storage cost
├─ Database query costs
└─ Compute time per operation
```

### Alerting

```
Critical Alerts:
├─ API error rate > 5% (5 min alert)
├─ Response time p95 > 5 sec (2 min alert)
├─ Database connection failures (immediate)
├─ LLM service unavailable (immediate)
├─ Storage disk full (immediate)
└─ Authentication failures > 10/min (5 min alert)

Warning Alerts:
├─ Response time p95 > 2 sec
├─ Error rate > 1%
├─ High memory usage (> 80%)
├─ Cache hit rate < 50%
└─ Database query time > 500ms
```

### Logging

```
Log Levels:
├─ DEBUG: Detailed development info
├─ INFO: Standard operational events
├─ WARN: Warning conditions
├─ ERROR: Error conditions
└─ FATAL: System-breaking errors

Logged Events:
├─ User authentication (login/logout)
├─ Document upload/processing
├─ Chat query and response
├─ Quiz generation and submission
├─ API errors with stack trace
├─ External service failures
├─ Performance anomalies
└─ Security events (failed auth attempts)

Log Format:
```json
{
  "timestamp": "2024-01-15T10:30:45.123Z",
  "level": "ERROR",
  "service": "chat-api",
  "userId": "user_123",
  "action": "query_processing",
  "message": "LLM timeout after 3 seconds",
  "context": {
    "documentId": "doc_456",
    "queryLength": 150
  },
  "requestId": "req_789"
}
```

---

## Deployment Architecture

### Infrastructure

```
Cloud Provider: Vercel
├─ Edge Network: Global CDN
├─ Serverless Functions: Next.js API routes
├─ Database: PostgreSQL (Vercel Postgres)
├─ Vector Store: pgvector extension
├─ File Storage: Vercel Blob
├─ Environment: Production + Preview

Deployment Process:
├─ Git push to main branch
├─ Vercel webhook triggered
├─ Build:
│  ├─ Install dependencies
│  ├─ Run linting
│  ├─ Run tests
│  ├─ Build Next.js
│  └─ Generate static assets
├─ Deploy:
│  ├─ Upload to edge network
│  ├─ Database migrations (if needed)
│  ├─ Health checks
│  └─ Notify on Slack
└─ Rollback: Previous deployment available
```

### Environment Configuration

```
Production:
├─ Region: US East (closest to users)
├─ Database: Replicated PostgreSQL
├─ Backups: Daily encrypted backups
├─ Monitoring: Full observability
└─ Budget alerts: Enabled

Staging:
├─ Clone of production
├─ Test new features
├─ Performance testing
├─ Security scanning
└─ Database: Sanitized copy of production

Development:
├─ Local SQLite or containerized PostgreSQL
├─ Mock external services
├─ Hot reload enabled
└─ Debug logging enabled
```

---

## Summary of Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Next.js + React** | Full-stack framework with optimal performance, excellent for both frontend & API |
| **PostgreSQL + pgvector** | Single database solution, native vector support, ACID compliance |
| **Gemini + Groq** | Gemini for primary quality, Groq for fallback/speed diversity |
| **Serverless (Vercel)** | Automatic scaling, no ops overhead, integrated ecosystem |
| **Semantic search** | Better relevance than keyword search, handles synonyms & context |
| **Streaming responses** | Faster perceived performance, real-time feedback to users |
| **Role-based access** | Flexible for future institutional features (teachers, admins) |
| **Caching strategy** | Reduces latency and external API costs |
| **Async processing** | Non-blocking, handles long-running operations gracefully |

