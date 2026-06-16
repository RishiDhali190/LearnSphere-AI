# LearnSphere AI - Complete File Structure

## Project Overview

This document provides a comprehensive guide to every file in the LearnSphere AI project, including their purpose, structure, and relationships.

## Directory Tree

```
LearnSphere-AI/
│
├── 📄 Configuration Files
│   ├── package.json                  # Project dependencies & scripts
│   ├── tsconfig.json                 # TypeScript configuration
│   ├── next.config.js                # Next.js configuration
│   ├── tailwind.config.ts            # Tailwind CSS configuration
│   ├── postcss.config.js             # PostCSS configuration
│   ├── .gitignore                    # Git ignore rules
│   ├── .env.local                    # Environment variables (local)
│   └── .env.local.example            # Environment template
│
├── 📚 Documentation Files (Root)
│   ├── README.md                     # Project overview & getting started
│   ├── QUICK_START.md                # 5-minute quick start guide
│   ├── SETUP.md                      # Detailed installation guide
│   ├── ARCHITECTURE.md               # System architecture & design
│   ├── DEPLOYMENT.md                 # Production deployment guide
│   ├── FEATURES.md                   # Complete feature walkthrough
│   ├── PROJECT_SUMMARY.md            # Executive project summary
│   └── FILE_STRUCTURE.md             # This file
│
├── prisma/
│   └── 🗄️ schema.prisma              # Database schema & models
│
├── public/
│   ├── uploads/                      # User uploaded documents
│   └── assets/                       # Static images & files
│
├── src/
│   │
│   ├── 🎨 app/                       # Next.js App Router
│   │   ├── layout.tsx                # Root layout component
│   │   ├── page.tsx                  # Landing/home page
│   │   ├── globals.css               # Global CSS styles
│   │   │
│   │   ├── auth/                     # Authentication pages
│   │   │   ├── login/
│   │   │   │   └── page.tsx          # Login page
│   │   │   └── signup/
│   │   │       └── page.tsx          # Signup page
│   │   │
│   │   ├── dashboard/                # Dashboard & main app
│   │   │   ├── page.tsx              # Dashboard home
│   │   │   ├── upload/
│   │   │   │   └── page.tsx          # Document upload page
│   │   │   └── chat/
│   │   │       └── [documentId]/
│   │   │           └── page.tsx      # Chat interface
│   │   │
│   │   └── api/                      # Next.js API Routes
│   │       ├── health/
│   │       │   └── route.ts          # Health check endpoint
│   │       │
│   │       ├── auth/                 # Authentication APIs
│   │       │   ├── [...nextauth]/
│   │       │   │   └── route.ts      # NextAuth handler
│   │       │   └── signup/
│   │       │       └── route.ts      # User registration
│   │       │
│   │       ├── documents/            # Document management
│   │       │   ├── route.ts          # List documents
│   │       │   └── upload/
│   │       │       └── route.ts      # Document upload
│   │       │
│   │       ├── chat/                 # Chat functionality
│   │       │   └── route.ts          # Chat endpoint
│   │       │
│   │       ├── quiz/                 # Quiz generation & submission
│   │       │   ├── route.ts          # Quiz operations
│   │       │   └── submit/
│   │       │       └── route.ts      # Quiz submission
│   │       │
│   │       └── summarize/            # Document summarization
│   │           └── route.ts          # Summarization endpoint
│   │
│   ├── 🧩 components/                # React Components
│   │   ├── Header.tsx                # Navigation header
│   │   ├── HeroSection.tsx           # Landing page hero
│   │   ├── FeaturesGrid.tsx          # Features showcase
│   │   ├── Footer.tsx                # Footer component
│   │   └── Button.tsx                # Reusable button
│   │
│   ├── 🛠️ lib/                       # Utility Functions
│   │   ├── prisma.ts                 # Prisma database client
│   │   ├── ai.ts                     # AI & LLM operations
│   │   ├── embedding.ts              # Vector embeddings
│   │   ├── pdf.ts                    # PDF extraction
│   │   └── vector-search.ts          # Semantic search
│   │
│   └── 📝 types/
│       └── index.ts                  # TypeScript type definitions
│
├── 🚀 Build & Deployment
│   └── .vercel/                      # Vercel deployment config (auto-generated)
│
└── 📦 Dependencies
    ├── node_modules/                 # Installed packages (not in repo)
    └── package-lock.json             # Dependency lock file

```

## Detailed File Descriptions

### Configuration Files

| File | Purpose | Type |
|------|---------|------|
| `package.json` | Node.js dependencies, scripts, metadata | JSON |
| `tsconfig.json` | TypeScript compiler options | JSON |
| `next.config.js` | Next.js build & runtime config | JavaScript |
| `tailwind.config.ts` | Tailwind CSS theme & plugins | TypeScript |
| `postcss.config.js` | PostCSS plugins for CSS | JavaScript |
| `.gitignore` | Git ignore patterns | Text |
| `.env.local` | Local environment variables | .env |
| `.env.local.example` | Template for environment setup | .env |

### Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| `README.md` | Project overview, features, tech stack | Everyone |
| `QUICK_START.md` | 5-minute setup guide | Developers |
| `SETUP.md` | Detailed installation & configuration | Developers |
| `ARCHITECTURE.md` | System design, data flow, tech decisions | Tech leads |
| `DEPLOYMENT.md` | Production deployment instructions | DevOps |
| `FEATURES.md` | Complete feature documentation | Users & Developers |
| `PROJECT_SUMMARY.md` | Executive summary & metrics | Stakeholders |
| `FILE_STRUCTURE.md` | This file - project layout | Everyone |

### Frontend Components (`src/components/`)

| Component | Purpose | Reusable |
|-----------|---------|----------|
| `Header.tsx` | Navigation & auth UI | Yes |
| `HeroSection.tsx` | Landing page hero content | Yes |
| `FeaturesGrid.tsx` | Features showcase grid | Yes |
| `Footer.tsx` | Footer with links | Yes |
| `Button.tsx` | Customizable button component | Yes |

### Pages (`src/app/`)

#### Public Pages
| Page | Route | Purpose |
|------|-------|---------|
| `page.tsx` | `/` | Landing/home page |
| `auth/login/page.tsx` | `/auth/login` | User login |
| `auth/signup/page.tsx` | `/auth/signup` | User registration |

#### Protected Pages
| Page | Route | Purpose | Auth Required |
|------|-------|---------|---------------|
| `dashboard/page.tsx` | `/dashboard` | Main dashboard | Yes |
| `dashboard/upload/page.tsx` | `/dashboard/upload` | Document upload | Yes |
| `dashboard/chat/[documentId]/page.tsx` | `/dashboard/chat/[id]` | Chat interface | Yes |

### API Routes (`src/app/api/`)

#### Authentication APIs
```
POST   /api/auth/signup               → User registration
POST   /api/auth/[...nextauth]        → NextAuth login/logout
GET    /api/auth/session              → Get current session
```

#### Document APIs
```
GET    /api/documents                 → List user documents
POST   /api/documents/upload          → Upload new document
```

#### Chat & Interaction APIs
```
POST   /api/chat                      → Send chat message
POST   /api/summarize                 → Generate summary
GET    /api/summarize                 → Get document summary
POST   /api/quiz                      → Generate quiz
GET    /api/quiz                      → Get user quizzes
POST   /api/quiz/submit               → Submit quiz answers
```

#### System APIs
```
GET    /api/health                    → Health check
```

### Utility Libraries (`src/lib/`)

| File | Purpose | Key Functions |
|------|---------|---|
| `prisma.ts` | Database client | PrismaClient initialization |
| `ai.ts` | LLM operations | generateResponse, generateQuiz, generateSummary |
| `embedding.ts` | Vector operations | generateEmbedding, cosineSimilarity |
| `pdf.ts` | PDF processing | extractPdfText, extractPdfTextClient |
| `vector-search.ts` | Semantic search | searchChunks, keywordSearch |

### TypeScript Types (`src/types/`)

| Type | Purpose |
|------|---------|
| `User` | User account data |
| `Document` | Document metadata |
| `DocumentChunk` | Text segment with embedding |
| `ChatSession` | Conversation thread |
| `Message` | Individual chat message |
| `Quiz` | Quiz assessment |
| `Question` | Quiz question |
| `QuizAttempt` | Quiz response |
| `LearningProgress` | User metrics |
| `Recommendation` | Learning suggestion |
| `ApiResponse` | Standard API response |

### Database Schema (`prisma/schema.prisma`)

10 Database tables:
1. **users** - User accounts
2. **documents** - Study materials
3. **document_chunks** - Content segments with vectors
4. **chat_sessions** - Conversation threads
5. **messages** - Chat messages
6. **quizzes** - Quiz records
7. **questions** - Quiz questions
8. **quiz_attempts** - Quiz responses
9. **learning_progress** - User metrics
10. **recommendations** - Personalized suggestions

### Styles & Assets

| Location | Purpose |
|----------|---------|
| `src/app/globals.css` | Global styles & animations |
| `tailwind.config.ts` | Tailwind theming |
| `public/uploads/` | User uploaded documents |
| `public/assets/` | Static images & files |

## File Dependencies & Relationships

```
User Registration
├── src/app/auth/signup/page.tsx
├── src/app/api/auth/signup/route.ts
├── src/lib/prisma.ts
└── prisma/schema.prisma (User model)

Document Upload
├── src/app/dashboard/upload/page.tsx
├── src/app/api/documents/upload/route.ts
├── src/lib/pdf.ts
├── src/lib/embedding.ts
├── src/lib/prisma.ts
└── prisma/schema.prisma (Document, DocumentChunk models)

Chat Interaction
├── src/app/dashboard/chat/[documentId]/page.tsx
├── src/app/api/chat/route.ts
├── src/lib/ai.ts
├── src/lib/vector-search.ts
├── src/lib/embedding.ts
├── src/lib/prisma.ts
└── prisma/schema.prisma (ChatSession, Message models)

Quiz Generation
├── src/app/dashboard/page.tsx (Quiz button)
├── src/app/api/quiz/route.ts
├── src/app/api/quiz/submit/route.ts
├── src/lib/ai.ts
├── src/lib/prisma.ts
└── prisma/schema.prisma (Quiz, Question, QuizAttempt models)
```

## Common File Modifications

### Adding New Features
1. Create new page in `src/app/`
2. Add API route in `src/app/api/`
3. Add components in `src/components/` if needed
4. Update types in `src/types/index.ts`
5. Update database schema in `prisma/schema.prisma`
6. Update documentation

### Fixing Bugs
1. Identify file: API route, component, or library
2. Check related types in `src/types/`
3. Check database queries in `prisma/schema.prisma`
4. Test changes with `npm run dev`
5. Update documentation if behavior changed

### Styling Changes
1. Edit `src/app/globals.css` for global styles
2. Edit `tailwind.config.ts` for theme
3. Use Tailwind classes in components
4. Check responsive design on mobile/tablet

## Build Output

After running `npm run build`, additional files are created:

```
.next/                          # Build output (not in version control)
├── static/                     # Optimized assets
├── server/                     # Server-side code
└── ...
```

## Environment-Specific Files

| Environment | File | Purpose |
|-------------|------|---------|
| Development | `.env.local` | Local dev variables |
| Production | `.env.production.local` | Production variables |
| CI/CD | `.vercel/` | Vercel deployment config |
| Testing | (to be created) | Test configuration |

## File Size Statistics

| Category | Approximate Size |
|----------|------------------|
| Configuration files | 50KB |
| Documentation | 200KB |
| Source code | 150KB |
| node_modules | 400MB+ |
| Build output | 2-5MB |

## Development Workflow

```
Edit file
    ↓
Save changes
    ↓
Next.js detects change
    ↓
Hot Module Reload (HMR)
    ↓
Browser updates automatically
    ↓
Check console for errors
```

## Deployment Process

```
Git push
    ↓
GitHub webhook
    ↓
Vercel build triggered
    ↓
npm install
    ↓
npm run build
    ↓
Deploy to CDN
    ↓
API routes deployed to serverless
    ↓
Database queries to production DB
```

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| React Components | PascalCase.tsx | `Header.tsx` |
| API Routes | kebab-case | `upload-document.ts` |
| Utilities | camelCase.ts | `generateResponse.ts` |
| Types | PascalCase.ts | `User.ts` |
| Styles | kebab-case.css | `global-styles.css` |
| Directories | kebab-case | `api-routes/` |

## Next Steps

1. **Understand Structure**: This layout follows Next.js 14 best practices
2. **Read Documentation**: Start with QUICK_START.md or SETUP.md
3. **Explore Code**: Start with `src/app/page.tsx`
4. **Make Changes**: Edit files and see hot reload
5. **Deploy**: Follow DEPLOYMENT.md when ready

## Quick Reference

| Need | File |
|------|------|
| Add page | Create in `src/app/` |
| Add API | Create in `src/app/api/` |
| Add component | Create in `src/components/` |
| Add type | Add to `src/types/index.ts` |
| Add database field | Update `prisma/schema.prisma` |
| Global styles | Edit `src/app/globals.css` |
| Environment var | Edit `.env.local` |
| Dependencies | Edit `package.json` |
| TypeScript config | Edit `tsconfig.json` |

---

**Total Files**: 50+  
**Lines of Code**: 5000+  
**Documentation**: 8 files  
**Configuration**: 8 files  
**Source Code**: 30+ files

Happy exploring! 🚀
