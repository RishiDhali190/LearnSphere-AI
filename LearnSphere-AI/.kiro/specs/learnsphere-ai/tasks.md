# Implementation Plan: LearnSphere AI

## Overview

LearnSphere AI combines RAG, semantic search, adaptive learning, and progress tracking. Implementation follows a layered approach: infrastructure → data models → RAG pipeline → chat interface → assessment system → progress tracking → UI components → security & optimization.

Each task builds on previous work with integrated testing for early bug detection.

## Tasks

- [ ] 1. Infrastructure and database setup
  - [x] 1.1 Configure NextAuth.js with Prisma adapter
    - Install and configure email/password and OAuth strategies
    - Create User, Account, Session models with JWT (24h expiry)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7_
  - [ ]* 1.2 Unit tests for auth configuration
    - _Requirements: 1.1, 1.6_
  - [ ] 1.3 Create Prisma schema for documents and vectors
    - Define models: Document, DocumentChunk, ChatSession, Message, Quiz, QuizAttempt, LearningProgress, Recommendation
    - Set up pgvector extension for 768-dim embeddings
    - Create performance indexes
    - _Requirements: 2.3, 2.4, 2.5, 3.2, 9.1_
  - [ ]* 1.4 Unit tests for database models
    - _Requirements: 2.4_

- [ ] 2. Document ingestion pipeline
  - [ ] 2.1 PDF extraction service
    - Parse PDFs using pdfjs-dist, extract text and structure
    - Implement chunking: 1000-char windows with 100-char overlap
    - _Requirements: 2.1, 2.2, 2.3, 2.5_
  - [ ]* 2.2 Unit tests for PDF processing
    - _Requirements: 2.1, 2.5_
  - [ ] 2.3 Document upload API (POST /api/documents/upload)
    - Validate file type and size (max 50MB)
    - Store to Vercel Blob, create Document record
    - Trigger async embedding job
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [ ]* 2.4 Integration tests for upload flow
    - _Requirements: 2.1, 2.2_

- [ ] 3. Embedding and vector storage
  - [ ] 3.1 Embedding service (Google Generative AI)
    - Batch generate embeddings for chunks
    - Implement retry logic with exponential backoff
    - Cache embeddings
    - _Requirements: 8.2_
  - [ ]* 3.2 Unit tests for embeddings
    - _Requirements: 8.2_
  - [ ] 3.3 Store embeddings in pgvector
    - Batch insert chunks with embeddings
    - Create HNSW index for fast search
    - _Requirements: 3.2_
  - [ ]* 3.4 Unit tests for vector storage
    - _Requirements: 3.2_

- [ ] 4. RAG pipeline (semantic search)
  - [ ] 4.1 Semantic search service
    - Embed queries, perform cosine similarity search
    - Return top 5 results with relevance scores
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  - [ ]* 4.2 Unit tests for search
    - _Requirements: 8.1, 8.2, 8.3_
  - [ ] 4.3 Context compilation for LLM
    - Format retrieved chunks with citations
    - Build system prompt with document context
    - Add proficiency-level instructions
    - _Requirements: 3.5, 3.6, 7.3, 7.4, 7.5_
  - [ ]* 4.4 Unit tests for context building
    - _Requirements: 3.5, 3.6_

- [ ] 5. LLM integration (Gemini primary, Groq fallback)
  - [ ] 5.1 Gemini API integration via Vercel AI SDK
    - Configure client, implement streaming
    - Token counting for monitoring
    - _Requirements: 3.1, 3.3, 3.4_
  - [ ]* 5.2 Unit tests for Gemini integration
    - _Requirements: 3.3, 3.4_
  - [ ] 5.3 Groq API fallback
    - Implement failover on timeout (>3s)
    - Retry logic with exponential backoff
    - _Requirements: 14.1, 14.2, 14.3, 14.4_
  - [ ]* 5.4 Unit tests for fallback logic
    - _Requirements: 14.2, 14.3, 14.4_

- [ ] 6. Chat API and conversation management
  - [ ] 6.1 Chat endpoint (POST /api/chat)
    - Handle new and existing sessions
    - Semantic search, context compilation, LLM call
    - Extract and store citations
    - Stream responses
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9_
  - [ ]* 6.2 Integration tests for chat flow
    - _Requirements: 3.1, 3.7, 3.8, 3.9_
  - [ ] 6.3 Conversation history API (GET /api/chat/sessions/[sessionId])
    - Retrieve messages with citations
    - Implement pagination
    - _Requirements: 3.7, 3.8_
  - [ ]* 6.4 Unit tests for history retrieval
    - _Requirements: 3.7_

- [ ] 7. Quiz generation and grading
  - [ ] 7.1 Quiz generation API (POST /api/quiz)
    - Generate MCQ, True/False, short-answer questions
    - Balance difficulty: 20% easy, 60% medium, 20% hard
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [ ]* 7.2 Unit tests for quiz generation
    - _Requirements: 6.2, 6.3, 6.4_
  - [ ] 7.3 Quiz submission API (POST /api/quiz/submit)
    - Auto-grade objective questions
    - AI-evaluate short answers with feedback
    - Calculate score and performance breakdown
    - _Requirements: 6.5, 6.6, 6.7, 6.8_
  - [ ]* 7.4 Integration tests for quiz flow
    - _Requirements: 6.1, 6.5, 6.6, 6.7, 6.8_

- [ ] 8. Summarization service
  - [ ] 8.1 Summarization API (POST /api/summarize)
    - Support document/chapter/topic levels
    - Generate summaries (20-40% of original length)
    - Extract key terms, cache with 7-day TTL
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_
  - [ ]* 8.2 Unit tests for summarization
    - _Requirements: 5.2, 5.4, 5.5, 5.7_


- [ ] 9. Proficiency assessment and adaptive explanations
  - [ ] 9.1 Proficiency tracker service
    - Analyze quiz history, classify: Beginner (0-40%), Intermediate (40-70%), Advanced (70-100%)
    - Update after each quiz
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.8_
  - [ ]* 9.2 Unit tests for proficiency classification
    - _Requirements: 7.2, 7.3_
  - [ ] 9.3 Adaptive explanation prompt building
    - Modify system prompt based on proficiency level
    - Add level-specific instructions (beginner: simple language; advanced: nuanced concepts)
    - _Requirements: 7.3, 7.4, 7.5, 7.6, 7.7_
  - [ ]* 9.4 Unit tests for adaptive prompts
    - _Requirements: 7.3, 7.4, 7.5, 7.6_

- [ ] 10. Progress tracking system
  - [ ] 10.1 Progress tracking service
    - Log activities: chat sessions, quizzes, documents, summaries
    - Calculate: study time, documents reviewed, quizzes completed, average score, streaks, milestones
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8_
  - [ ]* 10.2 Unit tests for progress calculations
    - _Requirements: 9.3, 9.4, 9.6, 9.7_
  - [ ] 10.3 Progress API (GET /api/progress)
    - Return dashboard data: stats, activities, milestones
    - _Requirements: 9.3, 9.4, 9.5, 9.8_
  - [ ]* 10.4 Integration tests for progress tracking
    - _Requirements: 9.1, 9.2, 9.3_

- [ ] 11. Recommendation engine
  - [ ] 11.1 Weak area detection service
    - Identify topics with score < 70% (critical, important, review)
    - Create recommendations with priority and resources
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_
  - [ ]* 11.2 Unit tests for recommendation logic
    - _Requirements: 10.2, 10.3, 10.4_
  - [ ] 11.3 Recommendations API (GET /api/progress/recommendations)
    - Return active recommendations sorted by priority
    - Include actionable descriptions
    - _Requirements: 10.6, 10.7, 10.8_
  - [ ]* 11.4 Integration tests for recommendations
    - _Requirements: 10.1, 10.6, 10.7_

- [ ] 12. Semantic search interface
  - [ ] 12.1 Search API (GET /api/search)
    - Embed query, perform similarity search with filters
    - Return ranked results with previews and relevance scores
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7_
  - [ ]* 12.2 Unit tests for search functionality
    - _Requirements: 8.2, 8.3, 8.4_

- [ ] 13. UI framework and auth pages
  - [x] 13.1 Tailwind CSS responsive components
    - Button, Card, Modal, Alert, Input, Badge components
    - Responsive breakpoints (mobile 320px, tablet 768px, desktop 1920px)
    - Dark/light theme support
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.10_
  - [ ]* 13.2 Unit tests for UI components
    - _Requirements: 11.1_
  - [ ] 13.3 Auth pages (landing, signup, login, verify, reset)
    - Landing with features and CTA
    - Signup/login forms with validation
    - Email verification and password reset pages
    - Wire to NextAuth.js
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.7, 1.8_
  - [ ]* 13.4 Integration tests for auth flows
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 14. Dashboard and feature pages
  - [ ] 14.1 Main dashboard page
    - Stats cards (study time, documents, quizzes, average score, streak)
    - Recent activities, milestones, quick actions
    - _Requirements: 9.3, 9.4, 9.5, 9.8_
  - [ ] 14.2 Document upload page
    - Drag-and-drop upload, progress bar
    - Document list with delete option
    - _Requirements: 2.1, 2.2, 2.3, 2.6, 2.8_
  - [ ] 14.3 Chat interface page
    - Message display with roles, loading indicators
    - Citations as expandable cards, message input
    - Document selector, conversation history sidebar
    - _Requirements: 3.1, 3.2, 3.5, 3.6, 3.7, 3.8, 3.9_
  - [ ] 14.4 Quiz page
    - Quiz generator form, question display
    - Multiple input types (MCQ, True/False, textarea)
    - Timer, results with feedback
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8_
  - [ ]* 14.5 Integration tests for pages
    - _Requirements: 11.1, 11.8_

- [ ] 15. Progress and recommendations UI
  - [ ] 15.1 Progress dashboard page
    - Stats, activity heatmap, performance chart
    - Milestones, PDF export button
    - _Requirements: 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10_
  - [ ] 15.2 Recommendations page
    - Recommendation cards with priority colors
    - Links to suggested resources, mark complete/dismiss
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8_
  - [ ]* 15.3 Integration tests for progress pages
    - _Requirements: 9.3, 10.6_

- [ ] 16. Security and access control
  - [ ] 16.1 HTTPS/TLS and encryption
    - TLS 1.2+ for all connections
    - AES-256 encryption for sensitive fields
    - Secure httpOnly cookies
    - _Requirements: 13.1, 13.2, 13.3_
  - [ ] 16.2 Role-based access control
    - Add role field (student, teacher, admin)
    - Middleware to check roles, restrict data access
    - Users access only their own data
    - _Requirements: 13.3, 13.5_
  - [ ] 16.3 Rate limiting and DDoS protection
    - Global: 1000 req/min per IP
    - Per-user: 100 req/min
    - LLM: 10 req/min
    - Auth: 5 failed attempts = 15 min lockout
    - _Requirements: 12.9, 13.9_
  - [ ]* 16.4 Unit tests for security
    - _Requirements: 13.3, 13.9_

- [ ] 17. Email service and notifications
  - [ ] 17.1 Email service integration
    - Configure provider, create templates
    - Verification, password reset, quiz completion emails
    - _Requirements: 1.2, 1.7, 17.1, 17.2, 17.3, 17.4_
  - [ ] 17.2 Notification system
    - Send verification email on signup
    - Password reset, quiz completion, milestone, streak emails
    - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5_
  - [ ]* 17.3 Integration tests for email flow
    - _Requirements: 1.2, 17.1_

- [ ] 18. Monitoring and error handling
  - [ ] 18.1 Error handling middleware
    - Log errors with context (userId, action, timestamp, stack)
    - Return user-friendly messages
    - Track error rates by endpoint
    - _Requirements: 12.9, 12.10, 15.5, 15.6_
  - [ ] 18.2 Response caching strategy
    - Document metadata (5 min), summaries (7 day), embeddings (24 hour)
    - Quiz results (permanent), cache invalidation
    - _Requirements: 12.5_
  - [ ]* 18.3 Unit tests for error handling
    - _Requirements: 12.10_

- [ ] 19. Performance optimization
  - [ ] 19.1 Client-side optimizations
    - Code splitting, lazy loading, image optimization
    - Browser caching via HTTP headers
    - Target: page load < 3 sec on 4G
    - _Requirements: 11.6, 11.7, 12.2, 12.3, 12.6_
  - [ ] 19.2 Server-side optimizations
    - Connection pooling, in-memory caching
    - Async processing, response streaming
    - Query caching (60s TTL)
    - Targets: chat < 3s, search < 1s, summaries < 2s
    - _Requirements: 12.2, 12.3, 12.4, 12.5, 12.6, 12.7_
  - [ ]* 19.3 Performance tests
    - Load test with 100+ concurrent users
    - _Requirements: 12.2, 12.3, 12.7_

- [ ] 20. Comprehensive testing
  - [ ] 20.1 Test infrastructure
    - Jest and Playwright setup
    - Mock external services (Gemini, Groq, embeddings)
    - Test utilities and fixtures
    - _Requirements: 18.1_
  - [ ] 20.2 Unit tests for core modules
    - Test all services: embedding, RAG, quiz, progress, recommendations
    - Target: 70% code coverage
    - _Requirements: 18.1_
  - [ ] 20.3 Integration tests for APIs
    - Auth, document, chat, quiz, progress flows
    - Mock external LLMs
    - _Requirements: 18.1_
  - [ ]* 20.4 End-to-end tests
    - Full learning journey: register → upload → chat → quiz → track progress
    - Desktop, tablet, mobile testing, theme switching
    - _Requirements: 11.1, 11.8, 18.1_

- [ ] 21. Production deployment and monitoring
  - [ ] 21.1 Production setup
    - Environment variables in Vercel
    - Database backup strategy (daily)
    - Error tracking (Sentry), log aggregation
    - _Requirements: 12.1, 12.8, 12.10_
  - [ ] 21.2 CI/CD pipeline
    - GitHub Actions on push: lint, test, build
    - Deploy to staging on PR, production on main
    - Rollback capability
    - _Requirements: 12.1, 20.1_
  - [ ] 21.3 Monitoring and alerting
    - Uptime monitoring (target 99.5%)
    - Alerts: error rate > 5%, response time p95 > 5s, DB failures, LLM unavailable
    - Dashboard with key metrics
    - _Requirements: 12.1, 12.2, 12.3, 15.1, 15.2, 15.3, 15.4, 15.5, 15.6_
  - [ ]* 21.4 Smoke tests for production
    - _Requirements: 12.1_

- [ ] 22. Documentation and onboarding
  - [ ] 22.1 User onboarding tutorial
    - Interactive walkthrough: upload → chat → quiz → progress
    - Contextual help with question mark icons
    - _Requirements: 18.3, 18.4, 18.5_
  - [ ] 22.2 Help documentation
    - FAQ, feature guides, troubleshooting
    - _Requirements: 18.4_
  - [ ]* 22.3 Documentation tests
    - _Requirements: 18.1_

- [ ] 23. Checkpoint - Core integration and testing
  - Verify all API endpoints
  - Verify auth, documents, chat, quiz, progress flows
  - Minimum 70% test coverage
  - Ask user if questions or issues arise

- [ ] 24. Final optimization and polish
  - [ ] 24.1 Performance tuning
    - Profile and optimize slow queries
    - Database index optimization
    - _Requirements: 12.2, 12.3, 12.4, 12.5_
  - [ ] 24.2 UX polish and accessibility
    - Keyboard navigation, color contrast (WCAG)
    - Screen reader testing, ARIA labels
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_
  - [ ] 24.3 Security audit
    - Review auth logic, verify no secret leakage
    - SQL injection and XSS checks
    - Rate limiting verification
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5, 13.6_

## Notes

- Tasks marked with `*` are optional test sub-tasks (can skip for MVP)
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Core implementation tasks should never be marked optional
- Testing tasks are co-located with implementation for early bug detection

## Task Dependency Graph

```json
{
  "waves": [
    {
      "id": 0,
      "tasks": ["1.1", "1.3", "13.1"]
    },
    {
      "id": 1,
      "tasks": ["1.2", "1.4", "2.1", "13.3", "17.1"]
    },
    {
      "id": 2,
      "tasks": ["2.2", "2.3", "3.1", "13.4", "16.1"]
    },
    {
      "id": 3,
      "tasks": ["2.4", "3.2", "3.3", "5.1", "16.2"]
    },
    {
      "id": 4,
      "tasks": ["3.4", "4.1", "5.3", "14.1", "17.2"]
    },
    {
      "id": 5,
      "tasks": ["4.2", "4.3", "5.4", "14.2", "16.3"]
    },
    {
      "id": 6,
      "tasks": ["4.4", "6.1", "9.1", "12.1", "18.1"]
    },
    {
      "id": 7,
      "tasks": ["6.2", "6.3", "7.1", "9.3", "14.3"]
    },
    {
      "id": 8,
      "tasks": ["6.4", "7.2", "7.3", "9.2", "14.4"]
    },
    {
      "id": 9,
      "tasks": ["7.4", "8.1", "9.4", "10.1", "15.1"]
    },
    {
      "id": 10,
      "tasks": ["8.2", "10.2", "10.3", "11.1", "15.2"]
    },
    {
      "id": 11,
      "tasks": ["10.4", "11.2", "11.3", "12.2", "15.3"]
    },
    {
      "id": 12,
      "tasks": ["11.4", "13.2", "14.5", "17.3", "18.2"]
    },
    {
      "id": 13,
      "tasks": ["16.4", "18.3", "19.1", "20.1"]
    },
    {
      "id": 14,
      "tasks": ["19.2", "19.3", "20.2", "20.3", "21.1"]
    },
    {
      "id": 15,
      "tasks": ["20.4", "21.2", "21.3", "22.1", "22.2"]
    },
    {
      "id": 16,
      "tasks": ["22.3", "24.1", "24.2", "24.3"]
    }
  ]
}
```

