# LearnSphere AI - Quick Start Guide

Get up and running with LearnSphere AI in 5 minutes!

## 1. Install Node.js

**macOS/Linux:**
```bash
# Using Homebrew
brew install node@18

# Verify installation
node --version  # Should be v18+
npm --version   # Should be v9+
```

**Windows:**
- Download from https://nodejs.org/
- Run installer
- Follow prompts
- Restart your terminal

## 2. Clone & Setup

```bash
# Clone repository
git clone https://github.com/yourusername/learnsphere-ai.git
cd LearnSphere-AI

# Install dependencies
npm install

# This will take 2-3 minutes...
```

## 3. Setup Database (Quick Option - Using Supabase)

### Option A: Cloud Database (Easiest)
```bash
# Go to https://supabase.com
# Create a free project (takes ~1 minute)
# Copy the connection string
# Run: CREATE EXTENSION IF NOT EXISTS vector;
```

### Option B: Local Database
```bash
# Install PostgreSQL
brew install postgresql  # macOS

# Start it
brew services start postgresql

# Create database
createdb learnsphere
psql learnsphere -c "CREATE EXTENSION vector;"
```

## 4. Setup Environment

```bash
# Copy example env file
cp .env.local.example .env.local

# Edit it
nano .env.local
```

Fill in these key variables:
```env
# Database (from Supabase or local)
DATABASE_URL="postgresql://..."

# Get from https://aistudio.google.com/app/apikey
GEMINI_API_KEY="AIzaSy..."

# Generate with: openssl rand -base64 32
NEXTAUTH_SECRET="your-secret"

# Keep as is for local development
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 5. Initialize Database

```bash
# Apply database schema
npx prisma db push

# Answer yes (y) if asked about data loss
```

## 6. Start Development Server

```bash
npm run dev

# Server will start at http://localhost:3000
# Open browser and visit that URL
```

## 7. Test It Out

### Create Account
1. Click "Get Started"
2. Enter your details
3. Account is created

### Upload Document
1. Go to Dashboard (top right)
2. Click "Upload Material"
3. Select any PDF or text file
4. Wait for upload

### Chat with AI
1. Click on the document
2. Ask "What is this document about?"
3. See AI response with citations

### Generate Quiz
1. Click "Quiz" button
2. Answer the questions
3. See your score

## Troubleshooting

### Port 3000 in Use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Database Error
```bash
# Check connection
npx prisma db execute --stdin

# Reset database (dev only)
npx prisma migrate reset
```

### API Key Error
- Verify GEMINI_API_KEY starts with "AIzaSy"
- Check it's valid at https://aistudio.google.com/app/apikey
- API needs to be enabled in Google Cloud Console

## Environment Variables Needed

### Required
```
DATABASE_URL           # PostgreSQL connection
GEMINI_API_KEY        # Google AI key
NEXTAUTH_SECRET       # Random 32-char string
```

### Optional
```
GROQ_API_KEY          # Alternative AI API
SESSION_MAX_AGE       # Session duration (default: 86400)
MAX_FILE_SIZE         # Upload limit (default: 52428800)
```

## Next Steps

1. **Read Full Documentation**
   - README.md - Overview
   - SETUP.md - Detailed setup
   - ARCHITECTURE.md - Technical details
   - FEATURES.md - Feature guide

2. **Explore Codebase**
   - Start with `src/app/page.tsx`
   - Check `src/app/api/` for APIs
   - Look at `prisma/schema.prisma` for DB

3. **Make Changes**
   - Edit files in `src/`
   - Changes auto-refresh in browser
   - Check browser console for errors

4. **Deploy (Optional)**
   - Push to GitHub
   - Connect to Vercel
   - Set environment variables
   - Deploy!

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server

# Database
npx prisma studio  # Open database UI
npx prisma db push # Sync schema

# Code Quality
npm run lint        # Run linter
npm run format      # Format code
```

## Project Structure (Simplified)

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── api/                  # Backend APIs
│   ├── auth/                 # Login/Signup
│   └── dashboard/            # Main app
├── components/               # React components
├── lib/                      # Utilities
└── types/                    # TypeScript types

prisma/
└── schema.prisma            # Database schema
```

## Need Help?

### Check These Files
- **Setup Issues**: See SETUP.md
- **Technical Details**: See ARCHITECTURE.md
- **Features Guide**: See FEATURES.md
- **Deployment**: See DEPLOYMENT.md

### Get Support
- GitHub Issues: https://github.com/yourusername/learnsphere-ai/issues
- Email: support@learnsphere.ai
- Documentation: See all .md files

## Key Technologies

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Prisma, NextAuth.js
- **AI**: Google Gemini API
- **Database**: PostgreSQL, pgvector
- **Hosting**: Vercel

## System Requirements

- **Node.js**: 18.0+
- **npm**: 9.0+
- **RAM**: 2GB minimum
- **Disk**: 500MB free space
- **Internet**: Required for Gemini API

## That's It! 🎉

You now have LearnSphere AI running locally. Start exploring and building!

### What's Next?
1. ✅ Local development running
2. ⬜ Create test documents
3. ⬜ Test all features
4. ⬜ Read full documentation
5. ⬜ Make customizations
6. ⬜ Deploy to Vercel

Happy learning! 🚀
