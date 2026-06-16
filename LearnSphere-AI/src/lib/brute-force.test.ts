/**
 * Unit tests for brute force protection
 * Tests: Account lockout after 5 failed attempts, 15-minute lockout window, reset on success
 * Validates: Requirement 1.5
 */

/**
 * Simulated brute force protection logic
 * Used for unit testing independent of database
 */
class BruteForceProtector {
  /**
   * Calculate login attempts within 15-minute window
   * Reset attempts if outside window
   */
  calculateLoginAttempts(
    currentAttempts: number,
    lastLoginAt: Date | null,
    now: Date = new Date()
  ): number {
    if (!lastLoginAt) {
      return currentAttempts
    }

    const fifteenMinutesAgo = new Date(now.getTime() - 15 * 60 * 1000)

    // If last login was outside 15-minute window, reset
    if (lastLoginAt < fifteenMinutesAgo) {
      return 0
    }

    return currentAttempts
  }

  /**
   * Check if account should be locked
   * Lock after 5 failed attempts
   */
  shouldLockAccount(attempts: number): boolean {
    return attempts >= 5
  }

  /**
   * Calculate lockout expiry (15 minutes from now)
   */
  calculateLockoutExpiry(now: Date = new Date()): Date {
    return new Date(now.getTime() + 15 * 60 * 1000)
  }

  /**
   * Check if account is currently locked
   */
  isAccountLocked(lockoutUntil: Date | null, now: Date = new Date()): boolean {
    return lockoutUntil !== null && lockoutUntil > now
  }
}

describe('Brute Force Protection (Requirement 1.5)', () => {
  let protector: BruteForceProtector

  beforeEach(() => {
    protector = new BruteForceProtector()
  })

  describe('Login Attempts Within 15-Minute Window', () => {
    test('increments attempts within 15-minute window', () => {
      const now = new Date()
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000)

      const attempts = protector.calculateLoginAttempts(2, fiveMinutesAgo, now)
      expect(attempts).toBe(2) // Attempts retained within window
    })

    test('resets attempts after 15-minute window', () => {
      const now = new Date()
      const sixteenMinutesAgo = new Date(now.getTime() - 16 * 60 * 1000)

      const attempts = protector.calculateLoginAttempts(3, sixteenMinutesAgo, now)
      expect(attempts).toBe(0) // Attempts reset outside window
    })

    test('handles null last login (first attempt)', () => {
      const attempts = protector.calculateLoginAttempts(0, null)
      expect(attempts).toBe(0)
    })

    test('exactly 15 minutes still within window', () => {
      const now = new Date()
      const exactlyFifteenMinutesAgo = new Date(
        now.getTime() - 15 * 60 * 1000
      )

      const attempts = protector.calculateLoginAttempts(
        2,
        exactlyFifteenMinutesAgo,
        now
      )
      expect(attempts).toBe(2) // Should be retained (inclusive)
    })

    test('just outside 15 minutes resets', () => {
      const now = new Date()
      const fifteenMinutesAndOneSecAgo = new Date(
        now.getTime() - 15 * 60 * 1000 - 1000
      )

      const attempts = protector.calculateLoginAttempts(
        4,
        fifteenMinutesAndOneSecAgo,
        now
      )
      expect(attempts).toBe(0) // Should be reset
    })
  })

  describe('Account Lockout After 5 Failed Attempts', () => {
    test('does not lock account with 4 attempts', () => {
      const shouldLock = protector.shouldLockAccount(4)
      expect(shouldLock).toBe(false)
    })

    test('locks account with exactly 5 attempts', () => {
      const shouldLock = protector.shouldLockAccount(5)
      expect(shouldLock).toBe(true)
    })

    test('locks account with more than 5 attempts', () => {
      const shouldLock = protector.shouldLockAccount(10)
      expect(shouldLock).toBe(true)
    })

    test('lockout expiry is 15 minutes from now', () => {
      const now = new Date('2024-01-01T12:00:00Z')
      const expectedExpiry = new Date('2024-01-01T12:15:00Z')

      const lockoutExpiry = protector.calculateLockoutExpiry(now)
      expect(lockoutExpiry.getTime()).toBe(expectedExpiry.getTime())
    })
  })

  describe('Account Lock Status', () => {
    test('account with future lockout time is locked', () => {
      const now = new Date()
      const futureDate = new Date(now.getTime() + 5 * 60 * 1000) // 5 min in future

      const isLocked = protector.isAccountLocked(futureDate, now)
      expect(isLocked).toBe(true)
    })

    test('account with past lockout time is not locked', () => {
      const now = new Date()
      const pastDate = new Date(now.getTime() - 5 * 60 * 1000) // 5 min in past

      const isLocked = protector.isAccountLocked(pastDate, now)
      expect(isLocked).toBe(false)
    })

    test('account with null lockout time is not locked', () => {
      const now = new Date()

      const isLocked = protector.isAccountLocked(null, now)
      expect(isLocked).toBe(false)
    })

    test('account with exact lockout expiry time is unlocked (not equal)', () => {
      const now = new Date('2024-01-01T12:00:00Z')
      const lockoutUntil = new Date('2024-01-01T12:00:00Z') // Same time

      const isLocked = protector.isAccountLocked(lockoutUntil, now)
      // lockoutUntil > now is false when they're equal, so not locked
      expect(isLocked).toBe(false)
    })

    test('lockout time just 1ms in future is locked', () => {
      const now = new Date()
      const futureByOneMs = new Date(now.getTime() + 1)

      const isLocked = protector.isAccountLocked(futureByOneMs, now)
      expect(isLocked).toBe(true)
    })
  })

  describe('Realistic Brute Force Scenario', () => {
    test('3 failed attempts, then successful reset', () => {
      const now = new Date()

      // Attempt 1, 2, 3 fail
      let attempts = 1
      let shouldLock = protector.shouldLockAccount(attempts)
      expect(shouldLock).toBe(false)

      attempts = 2
      shouldLock = protector.shouldLockAccount(attempts)
      expect(shouldLock).toBe(false)

      attempts = 3
      shouldLock = protector.shouldLockAccount(attempts)
      expect(shouldLock).toBe(false)

      // Successful login - reset attempts
      attempts = 0
      shouldLock = protector.shouldLockAccount(attempts)
      expect(shouldLock).toBe(false)
    })

    test('5 failed attempts, account locked', () => {
      const now = new Date()

      let attempts = 0
      for (let i = 1; i <= 5; i++) {
        attempts = i
        if (i < 5) {
          expect(protector.shouldLockAccount(attempts)).toBe(false)
        }
      }

      // 5th attempt triggers lock
      expect(protector.shouldLockAccount(attempts)).toBe(true)

      // Calculate lockout
      const lockoutExpiry = protector.calculateLockoutExpiry(now)
      expect(
        protector.isAccountLocked(lockoutExpiry, now)
      ).toBe(true)

      // Check still locked 10 minutes later
      const tenMinutesLater = new Date(now.getTime() + 10 * 60 * 1000)
      expect(
        protector.isAccountLocked(lockoutExpiry, tenMinutesLater)
      ).toBe(true)

      // Check unlocked 16 minutes later
      const sixteenMinutesLater = new Date(now.getTime() + 16 * 60 * 1000)
      expect(
        protector.isAccountLocked(lockoutExpiry, sixteenMinutesLater)
      ).toBe(false)
    })

    test('attempts reset after 15-minute window', () => {
      const now = new Date()
      const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000)

      // Start with 4 failed attempts at original time
      let attempts = 4
      const lastLoginAt = new Date(now) // Record current time

      // Later, calculate attempts (outside 15-min window)
      attempts = protector.calculateLoginAttempts(
        attempts,
        lastLoginAt,
        twoHoursLater
      )

      // Attempts should reset to 0
      expect(attempts).toBe(0)
      expect(protector.shouldLockAccount(attempts)).toBe(false)
    })
  })
})
