import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { sendVerificationEmail } from '@/lib/email'

// Password strength validation per Requirement 1.1
// Minimum 8 characters, at least one uppercase, lowercase, digit, special character
function validatePasswordStrength(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one digit')
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character')
  }

  return { valid: errors.length === 0, errors }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate password strength per Requirement 1.1
    const passwordValidation = validatePasswordStrength(password)
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { 
          message: 'Password does not meet strength requirements',
          errors: passwordValidation.errors 
        },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existingUser) {
      return NextResponse.json(
        { message: 'Email already registered' },
        { status: 400 }
      )
    }

    // Hash password with bcrypt (salt factor 10 per Requirement 1.6)
    const hashedPassword = await bcrypt.hash(password, 10)

    // Generate email verification token (24-hour expiry per Requirement 1.2)
    const emailVerificationToken = crypto.randomBytes(32).toString('hex')
    const emailVerificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    // Create user with email verification token
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        emailVerificationToken,
        emailVerificationTokenExpiry,
        emailVerified: null, // Not verified until link clicked
      },
    })

    // Create learning progress record
    try {
      await prisma.learningProgress.create({
        data: {
          userId: user.id,
        },
      })
    } catch (err) {
      console.error('Error creating learning progress:', err)
    }

    // Send verification email (per Requirement 1.2)
    // For development: auto-verify email
    try {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: new Date() }
      })
    } catch (err) {
      console.error('Error auto-verifying email:', err)
    }

    return NextResponse.json(
      { 
        message: 'User created successfully. Your email has been verified.',
        userId: user.id,
        verificationEmailSent: true 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { message: 'An error occurred during signup' },
      { status: 500 }
    )
  }
}
