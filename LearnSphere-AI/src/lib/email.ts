/**
 * Email utility functions for sending verification and password reset emails
 * Requirement 1.2 (Verification email), Requirement 1.7 (Password reset email)
 */

const FRONTEND_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

/**
 * Send verification email with 24-hour expiry link
 */
export async function sendVerificationEmail(
  email: string,
  token: string,
  userName: string
): Promise<void> {
  try {
    const verificationUrl = `${FRONTEND_URL}/auth/verify-email?token=${token}`

    // Log for development (shows email being sent)
    console.log('📧 Verification Email:', {
      to: email,
      subject: 'Verify Your Email - LearnSphere AI',
      verificationUrl,
      userName,
    })

    // TODO: Implement actual email sending
    // Example with Resend (popular Next.js choice):
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // const htmlContent = `<html>...</html>`; // Email HTML template
    // await resend.emails.send({
    //   from: 'noreply@learnsphere.ai',
    //   to: email,
    //   subject: 'Verify Your Email - LearnSphere AI',
    //   html: htmlContent,
    // });
  } catch (error) {
    console.error('Error sending verification email:', error)
    throw error
  }
}

/**
 * Send password reset email with 1-hour expiry link
 */
export async function sendPasswordResetEmail(
  email: string,
  token: string,
  userName: string
): Promise<void> {
  try {
    const resetUrl = `${FRONTEND_URL}/auth/reset-password?token=${token}`

    // Log for development (shows email being sent)
    console.log('📧 Password Reset Email:', {
      to: email,
      subject: 'Reset Your Password - LearnSphere AI',
      resetUrl,
      userName,
    })

    // TODO: Implement actual email sending with email service provider
    // Example with Resend (popular Next.js choice):
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // const htmlContent = `<html>...</html>`; // Email HTML template
    // await resend.emails.send({
    //   from: 'noreply@learnsphere.ai',
    //   to: email,
    //   subject: 'Reset Your Password - LearnSphere AI',
    //   html: htmlContent,
    // });
  } catch (error) {
    console.error('Error sending password reset email:', error)
    throw error
  }
}

/**
 * Send email OTP for MFA (when user has email MFA enabled)
 */
export async function sendMFAEmail(
  email: string,
  otp: string,
  userName: string
): Promise<void> {
  try {
    // Log for development (shows email being sent)
    console.log('📧 MFA Email:', {
      to: email,
      subject: 'Your LearnSphere AI Login Code',
      otp,
      userName,
    })

    // TODO: Implement actual email sending
    // Example with Resend:
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // const htmlContent = `<html>Your OTP: ${otp}</html>`;
    // await resend.emails.send({
    //   from: 'noreply@learnsphere.ai',
    //   to: email,
    //   subject: 'Your LearnSphere AI Login Code',
    //   html: htmlContent,
    // });
  } catch (error) {
    console.error('Error sending MFA email:', error)
    throw error
  }
}
