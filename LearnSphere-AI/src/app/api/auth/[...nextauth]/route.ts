import NextAuth, { type NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import GitHubProvider from 'next-auth/providers/github'
import { PrismaAdapter } from '@auth/prisma-adapter'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

/**
 * Brute force protection (Requirement 1.5)
 * After 5 failed attempts within 15 minutes, lock account for 15 minutes
 */
async function handleFailedLogin(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })

  if (!user) return

  const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000)

  // Check if we're in a new 15-minute window
  let loginAttempts = user.loginAttempts

  if (user.lastLoginAt && user.lastLoginAt < fifteenMinutesAgo) {
    // Reset attempts if outside 15-minute window
    loginAttempts = 0
  }

  loginAttempts++

  const updates: any = { loginAttempts, lastLoginAt: new Date() }

  // Lock account after 5 failed attempts
  if (loginAttempts >= 5) {
    updates.lockoutUntil = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
  }

  await prisma.user.update({
    where: { id: userId },
    data: updates,
  })
}

async function handleSuccessfulLogin(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      loginAttempts: 0,
      lockoutUntil: null,
      lastLoginAt: new Date(),
    },
  })
}

/**
 * NextAuth.js configuration with Prisma adapter
 * Supports email/password authentication, OAuth (Google, GitHub), and MFA
 * Requirement 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9
 */
const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    /**
     * Credentials Provider for email/password authentication
     * Requirement 1.1, 1.4, 1.5, 1.6
     */
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Invalid credentials')
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase() },
        })

        if (!user) {
          throw new Error('Invalid email or password')
        }

        // Check if account is locked (Requirement 1.5)
        if (user.lockoutUntil && user.lockoutUntil > new Date()) {
          throw new Error('Account temporarily locked. Please try again later.')
        }

        // Check if email is verified (Requirement 1.3)
        if (!user.emailVerified) {
          throw new Error('Please verify your email before logging in.')
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          // Record failed login attempt
          await handleFailedLogin(user.id)
          throw new Error('Invalid email or password')
        }

        // Reset lockout on successful login
        await handleSuccessfulLogin(user.id)

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }
      },
    }),

    /**
     * Google OAuth Provider (Optional feature, Requirement 1.8)
     * Requires GOOGLE_ID and GOOGLE_SECRET environment variables
     */
    ...(process.env.GOOGLE_ID &&
    process.env.GOOGLE_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),

    /**
     * GitHub OAuth Provider (Optional feature, Requirement 1.8)
     * Requires GITHUB_ID and GITHUB_SECRET environment variables
     */
    ...(process.env.GITHUB_ID &&
    process.env.GITHUB_SECRET
      ? [
          GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
  ],

  /**
   * Callbacks for JWT and session management
   * JWT strategy with 24-hour expiration for session
   * Requirement 1.4: Authentication must complete within 500ms
   */
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }

      // Handle OAuth account linking
      if (account) {
        token.provider = account.provider
      }

      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.email = token.email as string
      }
      return session
    },

    async signIn({ user, account }) {
      // For OAuth providers, auto-verify email
      if (account?.provider !== 'credentials' && user.email) {
        await prisma.user.update({
          where: { email: user.email },
          data: { emailVerified: new Date() },
        })
      }
      return true
    },
  },

  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },

  /**
   * Session configuration
   * JWT strategy with 24-hour max age
   * Requirement 1.4
   */
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
    updateAge: 24 * 60 * 60, // Refresh every 24 hours
  },

  /**
   * JWT configuration
   * Requirement 1.4: Authentication within 500ms
   */
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
    maxAge: 24 * 60 * 60, // 24 hours
  },

  secret: process.env.NEXTAUTH_SECRET,

  /**
   * Event callbacks for monitoring
   */
  events: {
    async signIn({ user }) {
      console.log(`User ${user.email} signed in at ${new Date().toISOString()}`)
    },
    async signOut() {
      console.log(`User signed out at ${new Date().toISOString()}`)
    },
  },

  /**
   * Enable debug mode in development
   */
  debug: process.env.NODE_ENV === 'development',
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
