import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

/**
 * MFA Setup endpoint (Requirement 1.9)
 * Generate a secret for authenticator apps or send OTP setup email
 * Returns QR code data for authenticator apps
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

    const { method } = await request.json()

    if (!method || !['authenticator', 'email'].includes(method)) {
      return NextResponse.json(
        { message: 'MFA method must be either "authenticator" or "email"' },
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

    if (method === 'authenticator') {
      // Generate a base32 encoded secret for authenticator apps
      // In production, use speakeasy or similar library
      const mfaSecret = crypto.randomBytes(20).toString('base64')

      // Store temporary secret (not yet enabled)
      await prisma.user.update({
        where: { id: user.id },
        data: {
          mfaSecret: mfaSecret, // Store temporarily until verified
        },
      })

      // Generate QR code URL for authenticator apps
      // This would typically be done with qrcode library
      const otpauthUrl = `otpauth://totp/LearnSphere:${encodeURIComponent(user.email)}?secret=${mfaSecret}&issuer=LearnSphere`

      return NextResponse.json(
        {
          message: 'MFA secret generated',
          method: 'authenticator',
          secret: mfaSecret,
          qrCodeUrl: otpauthUrl,
          instruction: 'Scan this QR code with your authenticator app and verify with the code to enable MFA',
        },
        { status: 200 }
      )
    }

    // Email MFA method
    return NextResponse.json(
      {
        message: 'Email MFA selected',
        method: 'email',
        instruction: 'During login, you will receive a 6-digit code via email that you must enter to verify your identity',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('MFA setup error:', error)
    return NextResponse.json(
      { message: 'An error occurred during MFA setup' },
      { status: 500 }
    )
  }
}
