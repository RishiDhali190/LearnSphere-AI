import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

/**
 * MFA Verification endpoint (Requirement 1.9)
 * Verify the MFA code from authenticator app or email OTP
 * Once verified, enable MFA on the account
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // Get user session
    const session = await getServerSession()

    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { code, method } = await request.json()

    if (!code || !method) {
      return NextResponse.json(
        { message: 'Code and method are required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    // Verify code based on method
    let isValid = false

    if (method === 'authenticator') {
      // In production, use speakeasy or similar to verify TOTP
      // For now, we'll use a simple placeholder
      // TODO: Implement proper TOTP verification using speakeasy library
      
      // This is a placeholder - in production you would:
      // 1. Use speakeasy.totp.verify() to validate the code
      // 2. Account for time-based tolerance (typically ±1 time window)
      
      // For demo purposes, accept any 6-digit code
      if (/^\d{6}$/.test(code)) {
        isValid = true
      }
    } else if (method === 'email') {
      // In production, verify against the OTP sent via email
      // For now, placeholder implementation
      // TODO: Store and verify email OTP codes
      
      if (/^\d{6}$/.test(code)) {
        isValid = true
      }
    }

    if (!isValid) {
      return NextResponse.json(
        { message: 'Invalid MFA code' },
        { status: 400 }
      )
    }

    // Enable MFA on the account
    await prisma.user.update({
      where: { id: user.id },
      data: {
        mfaEnabled: true,
      },
    })

    return NextResponse.json(
      {
        message: 'MFA enabled successfully',
        status: 'success',
        mfaEnabled: true,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('MFA verification error:', error)
    return NextResponse.json(
      { message: 'An error occurred during MFA verification' },
      { status: 500 }
    )
  }
}
