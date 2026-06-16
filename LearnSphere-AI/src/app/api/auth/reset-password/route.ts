import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

/**
 * Password reset validation helper
 */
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

/**
 * Password Reset endpoint (Requirement 1.7)
 * When a user submits a new password with a valid token, reset the password
 */
export async function POST(request: NextRequest) {
  try {
    const { token, newPassword } = await request.json()

    if (!token || !newPassword) {
      return NextResponse.json(
        { message: 'Token and new password are required' },
        { status: 400 }
      )
    }

    // Validate password strength
    const passwordValidation = validatePasswordStrength(newPassword)
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { 
          message: 'Password does not meet strength requirements',
          errors: passwordValidation.errors 
        },
        { status: 400 }
      )
    }

    // Find user with matching reset token
    const user = await prisma.user.findFirst({
      where: {
        passwordResetToken: token,
      },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid password reset token', status: 'invalid' },
        { status: 400 }
      )
    }

    // Check if token has expired (1 hour per Requirement 1.7)
    if (user.passwordResetTokenExpiry && user.passwordResetTokenExpiry < new Date()) {
      return NextResponse.json(
        { 
          message: 'Password reset link has expired. Please request a new one.',
          status: 'expired'
        },
        { status: 400 }
      )
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    // Update password and clear reset token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        passwordResetToken: null,
        passwordResetTokenExpiry: null,
        // Reset login attempts on successful password reset
        loginAttempts: 0,
        lockoutUntil: null,
      },
    })

    return NextResponse.json(
      { 
        message: 'Password reset successfully. You can now log in with your new password.',
        status: 'success'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Password reset error:', error)
    return NextResponse.json(
      { message: 'An error occurred during password reset' },
      { status: 500 }
    )
  }
}
