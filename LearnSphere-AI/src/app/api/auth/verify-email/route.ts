import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * Verify email endpoint (Requirement 1.2 & 1.3)
 * When a user clicks the verification link within 24 hours, activate the account
 * Token is included in the verification URL sent via email
 */
export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json(
        { message: 'Verification token is required' },
        { status: 400 }
      )
    }

    // Find user with matching token
    const user = await prisma.user.findFirst({
      where: {
        emailVerificationToken: token,
      },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid verification token' },
        { status: 400 }
      )
    }

    // Check if token has expired (24 hours per Requirement 1.3)
    if (user.emailVerificationTokenExpiry && user.emailVerificationTokenExpiry < new Date()) {
      return NextResponse.json(
        { 
          message: 'Verification token has expired. Please sign up again or request a new verification email.',
          status: 'expired'
        },
        { status: 400 }
      )
    }

    // Mark email as verified and clear the token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(),
        emailVerificationToken: null,
        emailVerificationTokenExpiry: null,
      },
    })

    return NextResponse.json(
      { 
        message: 'Email verified successfully. You can now log in.',
        status: 'success'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Email verification error:', error)
    return NextResponse.json(
      { message: 'An error occurred during email verification' },
      { status: 500 }
    )
  }
}

/**
 * GET endpoint to verify via URL parameter (for email links)
 * Used when user clicks email link directly
 */
export async function GET(request: NextRequest) {
  try {
    const token = request.nextUrl.searchParams.get('token')

    if (!token) {
      return NextResponse.json(
        { message: 'Verification token is required' },
        { status: 400 }
      )
    }

    // Find user with matching token
    const user = await prisma.user.findFirst({
      where: {
        emailVerificationToken: token,
      },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid verification token', status: 'invalid' },
        { status: 400 }
      )
    }

    // Check if token has expired
    if (user.emailVerificationTokenExpiry && user.emailVerificationTokenExpiry < new Date()) {
      return NextResponse.json(
        { 
          message: 'Verification token has expired',
          status: 'expired'
        },
        { status: 400 }
      )
    }

    // Mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(),
        emailVerificationToken: null,
        emailVerificationTokenExpiry: null,
      },
    })

    // Redirect to login page with success message
    return NextResponse.redirect(
      new URL('/auth/login?verified=true&message=Email verified successfully', request.url)
    )
  } catch (error) {
    console.error('Email verification error:', error)
    return NextResponse.redirect(
      new URL('/auth/login?verified=false&message=Verification failed', request.url)
    )
  }
}
