# LearnSphere AI - AI-Powered Learning Platform

A modern, intelligent learning platform that transforms static study materials into interactive conversations using artificial intelligence.

## 🎯 Overview

LearnSphere AI is a comprehensive educational technology platform designed to help students learn more efficiently by:
- Converting study materials (PDFs, documents) into interactive AI conversations
- Generating summaries and quizzes from learning content
- Providing personalized learning recommendations
- Tracking learning progress and engagement

## ✨ Features

### Core Features
1. **AI Chat with Learning Materials** - Upload PDFs and ask questions directly
2. **Intelligent Summarization** - Generate chapter/topic/document summaries
3. **Quiz Generator** - Auto-create MCQ, True/False, and short-answer quizzes
4. **Smart Search** - Semantic search across uploaded documents
5. **Progress Tracking** - Monitor study sessions and learning milestones
6. **Personalized Recommendations** - AI-suggested revision topics
7. **Citation-Based Responses** - Source attribution for increased trust
8. **Responsive UI** - Optimized for desktop, tablet, and mobile
9. **Secure Authentication** - User login and document management

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

### Backend
- **Next.js API Routes** - Serverless backend
- **Prisma** - ORM for database
- **NextAuth.js** - Authentication

### AI & ML
- **Google Generative AI (Gemini)** - LLM for responses and content generation
- **Vector Database** - PostgreSQL with pgvector for embeddings

### Database
- **PostgreSQL** - Primary database
- **Supabase** - Managed PostgreSQL hosting

### Deployment
- **Vercel** - Frontend and API hosting

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL database
- Google Generative AI API key
- Vercel account (for deployment)

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/learnsphere-ai.git
cd LearnSphere-AI
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configurations:
```
DATABASE_URL="postgresql://user:password@localhost:5432/learnsphere"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
GEMINI_API_KEY="your-gemini-api-key"
```

4. **Setup database**
```bash
npx prisma db push
npx prisma generate
```

5. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 Architecture

### System Components

```
┌─────────────────────────────────────────────────┐
│              User Interface (Next.js)             │
├─────────────────────────────────────────────────┤
│  Dashboard | Chat | Quiz | Progress | Settings  │
├─────────────────────────────────────────────────┤
│        Next.js API Routes (Backend)              │
├─────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐            │
│  │ Document     │  │ Chat & Quiz  │            │
│  │ Management   │  │ Processing   │            │
│  └──────────────┘  └──────────────┘            │
├─────────────────────────────────────────────────┤
│        AI Layer (Gemini API)                    │
│  - Text Generation                              │
│  - Embeddings                                   │
│  - Quiz Generation                              │
├─────────────────────────────────────────────────┤
│        Data Layer                               │
│  ┌──────────────┐  ┌──────────────┐            │
│  │ PostgreSQL   │  │ Vector Store │            │
│  │ (Users, etc) │  │ (Embeddings) │            │
│  └──────────────┘  └──────────────┘            │
└─────────────────────────────────────────────────┘
```

### Data Models

- **User** - Student account information
- **Document** - Uploaded learning materials
- **DocumentChunk** - Text segments with embeddings
- **ChatSession** - Conversation threads
- **Message** - Individual chat messages
- **Quiz** - Assessment records
- **Question** - Quiz questions
- **QuizAttempt** - Student quiz responses
- **LearningProgress** - Performance metrics
- **Recommendation** - Personalized suggestions

## 🚀 Getting Started

### 1. Create Account
- Sign up on the platform
- Verify email

### 2. Upload Materials
- Go to Dashboard
- Click "Upload Material"
- Select PDF or text document
- Document is automatically processed

### 3. Start Learning
- **Chat**: Ask questions about your materials
- **Summarize**: Generate quick revisions
- **Quiz**: Test your knowledge
- **Track Progress**: Monitor your learning

## 🔒 Security

- **Password Hashing** - bcryptjs for secure password storage
- **JWT Authentication** - Secure session tokens
- **Environment Variables** - Sensitive data protection
- **Database Encryption** - PostgreSQL SSL connections
- **User Isolation** - Document access control

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Sign in
- `GET /api/auth/session` - Get current session

### Documents
- `GET /api/documents` - List user documents
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/[id]` - Get document details

### Chat
- `POST /api/chat` - Send message

### Quiz
- `GET /api/quiz/[documentId]` - Generate quiz
- `POST /api/quiz/[quizId]/submit` - Submit quiz

## 🎨 UI Components

- **Header** - Navigation and auth
- **HeroSection** - Landing page hero
- **FeaturesGrid** - Feature showcase
- **Button** - Reusable button component
- **Footer** - Site footer

## 📈 Learning Progress Metrics

- Documents reviewed
- Total chat messages
- Quizzes completed
- Average quiz score
- Study streak
- Last activity timestamp

## 🔄 RAG Pipeline

1. **Document Upload** - PDF/text ingestion
2. **Text Extraction** - PDF parsing
3. **Chunking** - Split into semantic pieces
4. **Embedding** - Generate vector representations
5. **Storage** - Store in vector database
6. **Query** - Semantic search on user input
7. **Generation** - LLM generates context-aware response
8. **Citation** - Source attribution

## 🚀 Deployment

### Deploy to Vercel

```bash
# Build
npm run build

# Deploy
vercel
```

### Environment Setup for Production
```
DATABASE_URL=your-production-db
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=strong-secret-key
GEMINI_API_KEY=your-api-key
```

## 📝 Development

### Code Structure
```
LearnSphere-AI/
├── src/
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── auth/         # Auth pages
│   │   ├── dashboard/    # Dashboard pages
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   ├── lib/              # Utilities
│   └── types/            # TypeScript types
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

### Running Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

## 🐛 Troubleshooting

### Database Connection Issues
- Check DATABASE_URL format
- Verify PostgreSQL is running
- Check network connectivity

### API Key Issues
- Verify GEMINI_API_KEY is set
- Check API key validity
- Ensure API is enabled

### File Upload Issues
- Check file size limits
- Verify file type is allowed
- Check disk space

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Google Generative AI](https://ai.google.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🤝 Contributing

Contributions welcome! Please:
1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

MIT License - feel free to use this project

## 📧 Contact

For questions or support, please reach out to: support@learnsphere.ai

## 🙏 Acknowledgments

- Google Generative AI for LLM capabilities
- Next.js team for the amazing framework
- Vercel for hosting and deployment

---

**Happy Learning! 🎓**

Build intelligent learning experiences with LearnSphere AI.
