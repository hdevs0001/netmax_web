import { randomBytes } from 'node:crypto'
import { db } from '@/lib/server/db'
import { encryptSecret, makeEnrollmentQr, readChallenge } from '@/lib/server/mfa'
import { assertSameOrigin, handle, HttpError, json } from '@/lib/server/http'
import * as OTPAuth from 'otpauth'

export const POST = (req: Request) => handle(async () => {
  assertSameOrigin(req)
  const challenge = await readChallenge()
  if (challenge.purpose !== 'ENROLL' || challenge.user.mfaEnabled)
    throw new HttpError(409, 'MFA enrollment is not available for this challenge.')
  const secret = new OTPAuth.Secret({ size: 20 }).base32
  const encrypted = encryptSecret(secret)
  const expiresAt = new Date(Date.now() + 10 * 60_000)
  await db().mfaChallenge.update({ where: { id: challenge.id }, data: { pendingSecretEncrypted: encrypted, expiresAt } })
  const qr = await makeEnrollmentQr(secret, challenge.user.email)
  return json({ ...qr, manualKey: secret, expiresAt: expiresAt.toISOString() })
})
