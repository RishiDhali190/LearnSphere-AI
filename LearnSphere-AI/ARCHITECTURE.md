# LearnSphere AI - Architecture Documentation

## System Overview

LearnSphere AI is a full-stack web application built with modern technologies, featuring AI-powered learning assistance through a Retrieval-Augmented Generation (RAG) pipeline.

## High-Level Architecture

```
┌─────────────────────────────────────────────────┐
│           Frontend Layer (Next.js + React)       │
│  ┌───────────────────────────────────────────┐  │
│  │ Pages: Home | Dashboard | Chat | Auth    │  │
│  │ Components: Header | Chat | Upload       │  │
│  │ Styling: Tailwind CSS                   │  │
│  └───────────────────────────────────────────┘  │
├─────────────────────────────────────────────────┤
│        API Layer (Next.js Routes)               │
│  ┌───────────────────────────────────────────┐  │
│  │ /api/auth/*       - Authentication       │  │
│  │ /api/documents/*  - Document management  │  │
│  │ /api/chat         - Chat endpoint        │  │
│  │ /api/quiz/*       - Quiz operations      │  │
│  │ /api/summarize    - Summarization        │  │
│  └───────────────────────────────────────────┘  │
├─────────────────────────────────────────────────┤
│        Business Logic Layer                     │
│  ┌───────────────────────────────────────────┐  │
│  │ /lib/ai.ts         - LLM integration     │  │
│  │ /lib/embedding.ts  - Vector operations  │  │
│  │ /lib/pdf.ts        - PDF processing     │  │
│  │ /lib/vector-search.ts - Semantic search │  │
│  └───────────────────────────────────────────┘  │
├─────────────────────────────────────────────────┤
│        Data Access Layer (Prisma ORM)          │
├─────────────────────────────────────────────────┤
│           External Services                     │
│  ┌──────────────────┐  ┌──────────────────┐   │
│  │ Google Gemini    │  │ PostgreSQL       │   │
│  │ (LLM + Embeddings)│  │ (Database)       │   │
│  └──────────────────┘  └──────────────────┘   │
│  ┌──────────────────┐                          │
│  │ pgvector         │                          │
│  │ (Vector Storage) │                          │
│  └──────────────────┘                          │
└─────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Architecture

```
src/app/
├── page.tsx                      # Landing page
├── layout.tsx                    # Root layout
├── globals.css                   # Global styles
├── auth/
│   ├── login/page.tsx           # Login page
│   └── signup/page.tsx          # Signup page
├── dashboard/
│   ├── page.tsx                 # Dashboard
│   ├── upload/page.tsx          # Upload page
│   └── chat/[documentId]/page.tsx # Chat interface
└── api/
    ├── auth/
    │   ├── [...nextauth]/route.ts
    │   └── signup/route.ts
    ├── documents/
    │   ├── route.ts             # List documents
    │   └── upload/route.ts      # Upload handler
    ├── chat/route.ts            # Chat handler
    ├── quiz/
    │   ├── route.ts             # Quiz operations
    │   └── submit/route.ts      # Quiz submission
    └── summarize/route.ts       # Summarization

src/components/
├── Header.tsx                   # Navigation
├── HeroSection.tsx              # Landing hero
├── FeaturesGrid.tsx             # Features showcase
├── Footer.tsx                   # Footer
└── Button.tsx                   # Reusable button

src/lib/
├── prisma.ts                    # Database client
├── ai.ts                        # LLM operations
├── embedding.ts                 # Embedding generation
├── pdf.ts                       # PDF extraction
└── vector-search.ts            # Semantic search

src/types/
└── index.ts                     # TypeScript types
```

### Data Flow Diagram

```
User Upload Flow:
    User
      │
      ├─> Dashboard
      │       │
      ├─> Upload Page
      │       │
      └─> Select File
              │
              v
      POST /api/documents/upload
              │
              ├─> PDF Text Extraction
              │       │
              │       v
              │   Text Chunking
              │       │
              │       v
              │   Generate Embeddings
              │       │
              │       v
              │   Store in Database
              │
              └─> Return Document ID

Chat Flow:
    User Question
      │
      v
    POST /api/chat
      │
      ├─> Extract Query
      │       │
      │       v
      │   Generate Query Embedding
      │       │
      │       v
      │   Vector Search (pgvector)
      │       │
      │       v
      │   Retrieve Top 5 Chunks
      │
      ├─> Prepare Context
      │       │
      │       v
      │   Call Gemini API
      │       │
      │       v
      │   Generate Response
      │
      ├─> Extract Citations
      │       │
      │       v
      │   Store Message
      │
      └─> Return Response + Citations
```

## Database Schema

### Users Table
```sql
users {
  id: String (Primary Key)
  name: String
  email: String (Unique)
  password: String (hashed)
  image: String
  emailVerified: DateTime
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Documents Table
```sql
documents {
  id: String (Primary Key)
  userId: String (Foreign Key)
  title: String
  fileName: String
  fileUrl: String
  fileSize: Int
  fileType: String
  content: Text
  summary: Text
  uploadedAt: DateTime
  updatedAt: DateTime
}
```

### Document Chunks Table
```sql
document_chunks {
  id: String (Primary Key)
  documentId: String (Foreign Key)
  content: Text
  chunkIndex: Int
  startPage: Int
  endPage: Int
  embedding: Vector (768-dim)
  createdAt: DateTime
}
```

### Chat Sessions Table
```sql
chat_sessions {
  id: String (Primary Key)
  userId: String (Foreign Key)
  documentId: String (Foreign Key)
  title: String
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Messages Table
```sql
messages {
  id: String (Primary Key)
  sessionId: String (Foreign Key)
  role: String (user/assistant)
  content: Text
  citations: Array<String>
  createdAt: DateTime
}
```

### Quizzes Table
```sql
quizzes {
  id: String (Primary Key)
  userId: String (Foreign Key)
  documentId: String (Foreign Key)
  title: String
  description: String
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Questions Table
```sql
questions {
  id: String (Primary Key)
  quizId: String (Foreign Key)
  type: String (mcq/truefalse/shortanswer)
  questionText: Text
  options: Array<String>
  correctAnswer: String
  explanation: Text
  order: Int
  createdAt: DateTime
}
```

### Quiz Attempts Table
```sql
quiz_attempts {
  id: String (Primary Key)
  userId: String (Foreign Key)
  quizId: String (Foreign Key)
  score: Float
  totalQuestions: Int
  correctAnswers: Int
  responses: JSON
  startedAt: DateTime
  completedAt: DateTime
}
```

### Learning Progress Table
```sql
learning_progress {
  id: String (Primary Key)
  userId: String (Foreign Key, Unique)
  documentsReviewed: Int
  totalChatMessages: Int
  quizzesCompleted: Int
  averageQuizScore: Float
  studyStreak: Int
  lastActivityAt: DateTime
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Recommendations Table
```sql
recommendations {
  id: String (Primary Key)
  userId: String (Foreign Key)
  topic: String
  reason: Text
  priority: String (high/medium/low)
  createdAt: DateTime
  completedAt: DateTime
}
```

## RAG (Retrieval-Augmented Generation) Pipeline

### Step 1: Document Ingestion
```
PDF/Text File
    ↓
Extract Text
    ↓
Validate Content
    ↓
Store in Database
```

### Step 2: Text Chunking
```
Full Document Text
    ↓
Split into 1000-char chunks
    ↓
Preserve context
    ↓
Index by position
```

### Step 3: Embedding Generation
```
Text Chunk
    ↓
Google Generative AI (embedding-001)
    ↓
768-dimensional vector
    ↓
Store in PostgreSQL pgvector
```

### Step 4: Query Processing
```
User Question
    ↓
Generate Query Embedding
    ↓
Cosine Similarity Search
    ↓
Retrieve Top-5 Relevant Chunks
```

### Step 5: Response Generation
```
Query + Top Chunks
    ↓
Create Prompt with Context
    ↓
Call Gemini API
    ↓
Stream Response
    ↓
Extract Citations
    ↓
Format for Frontend
```

## Authentication Flow

```
1. Signup
   POST /api/auth/signup
   ├─> Validate Input
   ├─> Hash Password (bcrypt)
   ├─> Create User
   ├─> Create Learning Progress
   └─> Return Success

2. Login
   POST /api/auth/login
   ├─> Validate Credentials
   ├─> Compare Password
   ├─> Generate JWT Token
   ├─> Set Session
   └─> Redirect to Dashboard

3. Protected Routes
   ├─> Check JWT Token
   ├─> Verify User
   ├─> Grant Access
   └─> Otherwise Redirect to Login

4. Logout
   ├─> Clear Session
   ├─> Invalidate Token
   └─> Redirect to Home
```

## API Design

### RESTful Endpoints

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| POST | /api/auth/signup | Register user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/documents | List documents | Yes |
| POST | /api/documents/upload | Upload document | Yes |
| POST | /api/chat | Send chat message | Yes |
| GET | /api/quiz | Get quizzes | Yes |
| POST | /api/quiz | Generate quiz | Yes |
| POST | /api/quiz/submit | Submit quiz | Yes |
| POST | /api/summarize | Generate summary | Yes |

### Response Format

Success Response:
```json
{
  "status": "success",
  "data": {},
  "message": "Operation successful"
}
```

Error Response:
```json
{
  "status": "error",
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

## Security Considerations

### Authentication & Authorization
- JWT-based session management
- NextAuth.js for OAuth/credentials
- Secure password hashing with bcrypt
- Database-backed sessions

### Data Protection
- HTTPS/TLS for all communication
- SQL injection prevention via Prisma
- XSS protection via React
- CSRF protection via NextAuth

### Input Validation
- File type validation
- File size limits (50MB max)
- Query string sanitization
- Request body validation

### Rate Limiting
- API endpoint throttling
- File upload limits
- Query limits

## Performance Optimization

### Caching
- Client-side: React component state
- Server-side: Database query caching
- API response caching (60s)

### Database Optimization
- Indexed vector search on embeddings
- Connection pooling via Prisma
- Lazy loading of relations

### Frontend Optimization
- Code splitting with Next.js
- Image optimization
- CSS compression
- JavaScript minification

## Scalability

### Horizontal Scaling
- Stateless API design
- Database connection pooling
- CDN for static assets
- Load balancing via Vercel

### Vertical Scaling
- Read replicas for database
- Redis for caching
- Message queue for async tasks
- Dedicated ML services

## Monitoring & Logging

### Application Monitoring
- Error tracking
- Performance metrics
- User analytics
- API usage

### Database Monitoring
- Query performance
- Connection pool status
- Backup verification
- Storage usage

## Deployment Architecture

```
GitHub Repository
        ↓
    Webhook
        ↓
Vercel Build Pipeline
        ↓
    ├─ Build Next.js App
    ├─ Run Tests
    ├─ Generate Static Assets
    └─ Deploy to CDN
        ↓
    Production Environment
        ├─ Edge Network (CDN)
        ├─ Serverless Functions
        └─ PostgreSQL Database
```

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 | React Framework |
| | TypeScript | Type Safety |
| | Tailwind CSS | Styling |
| | React Hooks | State Management |
| **Backend** | Next.js API Routes | Serverless Functions |
| | Prisma | ORM |
| | NextAuth.js | Authentication |
| **AI/ML** | Google Generative AI | LLM & Embeddings |
| **Database** | PostgreSQL | Primary Database |
| | pgvector | Vector Storage |
| **Deployment** | Vercel | Hosting |
| **Security** | bcrypt | Password Hashing |
| | JWT | Token Management |
