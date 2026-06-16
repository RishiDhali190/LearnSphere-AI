# LearnSphere AI - Complete Setup Guide

## Prerequisites

Before starting, ensure you have:
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** ([Download](https://git-scm.com/))
- **PostgreSQL** 13+ or Supabase account ([Sign up](https://supabase.com/))
- **Google Cloud Account** for Gemini API ([Sign up](https://cloud.google.com/))

## Step 1: Clone Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/learnsphere-ai.git

# Navigate to project directory
cd LearnSphere-AI

# Install dependencies
npm install
# or
yarn install
```

## Step 2: Set Up Database

### Option A: Using Supabase (Recommended)

1. **Create Supabase Project**
   - Go to https://supabase.com
   - Click "New Project"
   - Choose organization and billing
   - Select region closest to you
   - Wait for provisioning (2-3 minutes)

2. **Get Connection String**
   - Go to Settings → Database
   - Copy the connection string
   - Replace password with the password you set
   - Format: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`

3. **Enable pgvector Extension**
   - Go to SQL Editor
   - Create new query
   - Run:
   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

### Option B: Local PostgreSQL

1. **Install PostgreSQL**
   ```bash
   # macOS with Homebrew
   brew install postgresql

   # Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib

   # Windows
   # Download from https://www.postgresql.org/download/windows/
   ```

2. **Start PostgreSQL Service**
   ```bash
   # macOS
   brew services start postgresql

   # Linux
   sudo systemctl start postgresql

   # Windows - Already running if installed
   ```

3. **Create Database**
   ```bash
   # Connect to PostgreSQL
   psql postgres

   # Create database
   CREATE DATABASE learnsphere;

   # Enable pgvector
   \c learnsphere
   CREATE EXTENSION IF NOT EXISTS vector;

   # Exit
   \q
   ```

4. **Get Connection String**
   ```
   postgresql://postgres:password@localhost:5432/learnsphere
   ```

## Step 3: Set Up Environment Variables

1. **Create .env.local file**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Edit .env.local**
   ```bash
   # Use your preferred editor
   nano .env.local
   # or
   code .env.local
   ```

3. **Fill in the variables:**

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/learnsphere"

   # NextAuth Configuration
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"  # Generate: openssl rand -base64 32

   # Google Gemini API
   GEMINI_API_KEY="your-gemini-api-key"

   # Optional: Groq API
   GROQ_API_KEY="your-groq-api-key"

   # File Upload Settings
   MAX_FILE_SIZE="52428800"  # 50MB in bytes
   ALLOWED_FILE_TYPES="application/pdf,text/plain"

   # Vector Database (same as DATABASE_URL usually)
   VECTOR_DB_URL="postgresql://user:password@localhost:5432/learnsphere"

   # Session Settings
   SESSION_MAX_AGE="86400"  # 24 hours in seconds

   # Frontend
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

## Step 4: Get API Keys

### Google Generative AI (Gemini)

1. **Visit Google AI Studio**
   - Go to https://aistudio.google.com/app/apikey
   - Click "Create API Key"
   - Select your Google Cloud project
   - Copy the generated API key

2. **Add to .env.local**
   ```env
   GEMINI_API_KEY="AIzaSy..."
   ```

3. **Enable Required APIs**
   - Go to Google Cloud Console
   - Enable "Generative Language API"
   - Enable "Cloud Vision API" (for image processing)

### (Optional) Groq API

1. **Sign Up at Groq**
   - Go to https://console.groq.com
   - Create account
   - Go to API keys
   - Create new API key

2. **Add to .env.local**
   ```env
   GROQ_API_KEY="gsk_..."
   ```

## Step 5: Generate NEXTAUTH_SECRET

```bash
# Generate a secure random string
openssl rand -base64 32

# Windows users (if OpenSSL not available)
# Go to https://www.random.org/bytes/ and copy 32 random bytes in base64
# Or use PowerShell:
# [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Add the output to .env.local
```

## Step 6: Database Migrations

```bash
# Push schema to database
npx prisma db push

# Generate Prisma client
npx prisma generate

# Optional: Open Prisma Studio to view data
npx prisma studio
```

If you see prompts about data loss, type `y` for yes (first time setup).

## Step 7: Start Development Server

```bash
# Development mode with hot reload
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

You should see the LearnSphere AI landing page!

## Step 8: Test the Application

### Create Test Account
1. Click "Get Started"
2. Fill signup form
3. Verify account creation

### Upload Test Document
1. Go to Dashboard
2. Click "Upload Material"
3. Select a PDF or text file
4. Wait for processing

### Test Chat
1. Click on uploaded document
2. Ask a question like "What is the main topic?"
3. Verify AI response

### Generate Quiz
1. Click "Quiz" button
2. Quiz should generate automatically
3. Take the quiz

## Step 9: Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process using port 3000
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

### Database Connection Error
```bash
# Test connection
npx prisma db execute --stdin < test.sql

# Check PostgreSQL service
# macOS
brew services list

# Linux
sudo systemctl status postgresql

# Windows - Check Services panel
```

### Missing Dependencies
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Clear cache if needed
npm cache clean --force
```

### GEMINI_API_KEY Error
- Verify API key format starts with "AIzaSy"
- Check API is enabled in Google Cloud Console
- Ensure quota is available

### Prisma Client Error
```bash
# Regenerate Prisma client
npx prisma generate

# Clear Prisma cache
rm -rf node_modules/.prisma
npm install
```

## Step 10: Development Workflow

### Project Structure
```
src/
├── app/              # Next.js app directory
├── components/       # React components
├── lib/              # Utilities and helpers
├── types/            # TypeScript definitions
```

### Making Changes
1. Edit files in `src/`
2. Changes auto-refresh in browser
3. Check for TypeScript errors

### Running Linter
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## Step 11: Optional - Docker Setup

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t learnsphere-ai .
docker run -p 3000:3000 learnsphere-ai
```

## Step 12: Deploy to Vercel (Optional)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add GEMINI_API_KEY
# ... add other variables

# Redeploy
vercel --prod
```

## Common Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run lint            # Run linter
npm run build           # Build for production
npm start               # Start production server

# Database
npx prisma db push     # Sync schema to database
npx prisma db execute  # Execute SQL
npx prisma studio     # Open database UI
npx prisma migrate dev # Create migration
npx prisma reset      # Reset database (dev only)

# Dependencies
npm install            # Install packages
npm update             # Update packages
npm list               # List installed packages
```

## Environment-Specific Setup

### Production Environment
- Use Supabase or managed PostgreSQL
- Set strong `NEXTAUTH_SECRET`
- Use production API keys
- Enable HTTPS
- Set appropriate `NEXTAUTH_URL`

### Staging Environment
- Use separate database
- Use staging API keys if available
- Mirror production settings
- Test before deploying to production

### Development Environment
- Use local PostgreSQL
- Use development API keys
- Can use `http://localhost` for URLs
- Enable debug logging

## Next Steps

1. **Read Documentation**
   - See `ARCHITECTURE.md` for technical details
   - See `DEPLOYMENT.md` for production setup
   - See `README.md` for feature overview

2. **Explore Codebase**
   - Start with `src/app/page.tsx`
   - Check `src/app/api/` for backend logic
   - Review `prisma/schema.prisma` for data models

3. **Start Development**
   - Create feature branches
   - Make improvements
   - Test thoroughly
   - Submit pull requests

## Support & Resources

- **Documentation**
  - [Next.js Docs](https://nextjs.org/docs)
  - [Prisma Docs](https://www.prisma.io/docs/)
  - [Tailwind CSS](https://tailwindcss.com/docs)

- **API Documentation**
  - [Google Generative AI](https://ai.google.dev/)
  - [NextAuth.js](https://next-auth.js.org/)

- **Debugging**
  - Check browser console for errors
  - View server logs in terminal
  - Open `http://localhost:3000/api/trpc` for API inspection
  - Use `npx prisma studio` for database inspection

## Verification Checklist

- [ ] Node.js 18+ installed
- [ ] PostgreSQL running
- [ ] `.env.local` file created with all variables
- [ ] Database migrations completed
- [ ] `npm run dev` runs without errors
- [ ] Can access `http://localhost:3000`
- [ ] Can create account
- [ ] Can upload document
- [ ] Can chat with document
- [ ] Can generate quiz

## Congratulations! 🎉

Your LearnSphere AI development environment is ready. Start building!

For questions or issues, check the troubleshooting section above or open a GitHub issue.
