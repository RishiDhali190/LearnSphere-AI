import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'
import { sendPasswordResetEmail } from '@/lib/email'

/**
 * Password Reset Request endpoint (Requirement 1.7)
 * When a user requests a password reset, send a reset link valid for 1 hour
 */
export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      )
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    // For security, don't reveal whether email exists
    if (!user) {
      return NextResponse.json(
        { 
          message: 'If an account exists with this email, you will receive a password reset link.',
          status: 'success'
        },
        { status: 200 }
      )
    }

    // Generate password reset token (1-hour expiry per Requirement 1.7)
    const passwordResetToken = crypto.randomBytes(32).toString('hex')
    const passwordResetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

    // Store reset token in database
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetToken,
        passwordResetTokenExpiry,
      },
    })

    // Send password reset email
    try {
      await sendPasswordResetEmail(user.email, passwordResetToken, user.name || 'User')
    } catch (err) {
      console.error('Error sending password reset email:', err)
      // Continue anyway - user can try again
    }

    return NextResponse.json(
      { 
        message: 'If an account exists with this email, you will receive a password reset link.',
        status: 'success'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Password reset request error:', error)
    return NextResponse.json(
      { message: 'An error occurred during password reset request' },
      { status: 500 }
    )
  }
}
