# LearnSphere AI - Deployment Guide

## Table of Contents
1. [Vercel Deployment](#vercel-deployment)
2. [Database Setup](#database-setup)
3. [Environment Variables](#environment-variables)
4. [API Keys Setup](#api-keys-setup)
5. [Post-Deployment](#post-deployment)

## Vercel Deployment

### Prerequisites
- GitHub account with the repository
- Vercel account (https://vercel.com)
- Environment variables prepared

### Deployment Steps

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Select your GitHub repository
   - Choose the root directory: `./`

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add all required variables from `.env.local.example`

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

## Database Setup

### Using Supabase (Recommended)

1. **Create Supabase Project**
   - Sign up at https://supabase.com
   - Create a new project
   - Wait for provisioning

2. **Get Connection String**
   - In Supabase dashboard, go to Settings > Database
   - Copy the connection string with your password
   - Update `DATABASE_URL` in Vercel

3. **Enable pgvector**
```sql
-- In Supabase SQL Editor
CREATE EXTENSION IF NOT EXISTS vector;
```

4. **Run Migrations**
```bash
npx prisma db push
```

### Using PostgreSQL Directly

If self-hosting PostgreSQL:

1. **Ensure Extensions**
```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

2. **Update DATABASE_URL**
```
DATABASE_URL="postgresql://user:password@host:port/dbname"
```

## Environment Variables

### Required Variables for Production

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-very-secret-key"

# AI APIs
GEMINI_API_KEY="your-gemini-api-key"
GROQ_API_KEY="your-groq-api-key" (optional)

# File Upload
MAX_FILE_SIZE="52428800"
ALLOWED_FILE_TYPES="application/pdf,text/plain"

# Vector Database
VECTOR_DB_URL="postgresql://..."

# Session
SESSION_MAX_AGE="86400"

# Frontend
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Generating NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

## API Keys Setup

### Google Generative AI (Gemini)

1. **Get API Key**
   - Go to https://aistudio.google.com/app/apikey
   - Create a new API key
   - Enable Generative Language API

2. **Add to Environment**
```env
GEMINI_API_KEY="your-api-key"
```

### Groq API (Optional Alternative)

1. **Get API Key**
   - Sign up at https://console.groq.com
   - Create an API key
   - Copy the key

2. **Add to Environment**
```env
GROQ_API_KEY="your-api-key"
```

## Build & Deployment

### Build Command
```bash
npm run build
```

### Start Command
```bash
npm start
```

### Environment in Vercel

1. Go to Project Settings
2. Select Environment Variables
3. Add variables for Production
4. Optionally add for Preview/Development

## Post-Deployment

### 1. Test Deployment

```bash
# Test the health endpoint
curl https://yourdomain.com/api/auth/signin

# Test database connection
# Try creating an account
```

### 2. Run Database Migrations

```bash
# In Vercel CLI or local
npx prisma db push
npx prisma migrate deploy
```

### 3. Create Admin User (Optional)

```bash
# Use the signup endpoint to create first user
POST https://yourdomain.com/api/auth/signup
{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "secure-password"
}
```

### 4. Monitor Deployment

- Check Vercel dashboard for logs
- Monitor database performance
- Track API usage

## Troubleshooting

### Deployment Fails

**Check build logs:**
- Vercel Dashboard > Deployments > Failed > View Logs

**Common issues:**
- Missing environment variables
- Node version mismatch (ensure 18+)
- Dependencies not installed

### Database Connection Issues

```bash
# Test connection locally first
npx prisma db execute

# Check Supabase status
# Visit https://status.supabase.com/
```

### CORS Issues

If frontend requests are blocked:

1. Check `NEXT_PUBLIC_APP_URL`
2. Add allowed origins in API routes
3. Update NextAuth configuration

### File Upload Issues

1. Check file size limit: `MAX_FILE_SIZE`
2. Verify upload directory exists
3. Check cloud storage configuration

## Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] SSL/HTTPS enabled
- [ ] CORS properly configured
- [ ] API rate limiting set up
- [ ] Error logging enabled
- [ ] Backup strategy implemented
- [ ] Monitoring and alerts configured
- [ ] Security headers set
- [ ] API keys secured
- [ ] Database backups scheduled
- [ ] Performance monitoring enabled

## Custom Domain Setup

### With Vercel

1. In Vercel Settings > Domains
2. Add your custom domain
3. Update DNS records as indicated
4. SSL certificate auto-generated

### DNS Configuration

For example.com:
```
CNAME example.com -> cname.vercel-dns.com.
```

## Scaling Considerations

### Database Optimization
- Enable query optimization
- Set up read replicas
- Use connection pooling

### Caching Strategy
- Implement Redis for sessions
- Cache document chunks
- Use CDN for static assets

### API Optimization
- Rate limiting per user
- Request batching
- Response compression

## Backup & Recovery

### Database Backups
```bash
# Supabase auto backups (7-day retention)
# Manual backup
pg_dump $DATABASE_URL > backup.sql
```

### Recovery
```bash
psql $DATABASE_URL < backup.sql
```

## Support

For deployment issues:
- Check Vercel documentation: https://vercel.com/docs
- Check Supabase documentation: https://supabase.com/docs
- Open GitHub issues for code problems
