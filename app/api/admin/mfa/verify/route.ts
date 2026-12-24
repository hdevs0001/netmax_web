import { cookies } from 'next/headers'
import { z } from 'zod'
import { createSession } from '@/lib/server/auth'
import { db } from '@/lib/server/db'
import { clearChallenge, createRecoveryCodes, decryptSecret, hashRecoveryCode, readChallenge, recordChallengeFailure, verifyTotpAndConsume } from '@/lib/server/mfa'
import { assertSameOrigin, handle, HttpError, json, readBody } from '@/lib/server/http'

const input = z.object({ code: z.string().min(6).max(64) })
const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/' }

export const POST = (req: Request) => handle(async () => {
  assertSameOrigin(req)
  const { code } = await readBody(req, input)
  const challenge = await readChallenge()
  if (challenge.purpose === 'ENROLL') {
    if (!challenge.pendingSecretEncrypted) throw new HttpError(409, 'Start MFA setup before verifying your authenticator.')
    let secret: string
    try { secret = decryptSecret(challenge.pendingSecretEncrypted) } catch { throw new HttpError(500, 'Unable to read the pending MFA secret.') }
    const acceptedCounter = await verifyTotpAndConsume(challenge.userId, secret, code, null)
    if (acceptedCounter === null) {
      await recordChallengeFailure(challenge.id)
      throw new HttpError(401, 'That code is invalid or expired. Check your authenticator and try again.')
    }
    const recoveryCodes = createRecoveryCodes()
    await db().$transaction(async (tx) => {
      await tx.adminUser.update({ where: { id: challenge.userId }, data: { mfaEnabled: true, totpSecret: challenge.pendingSecretEncrypted, lastTotpCounter: BigInt(acceptedCounter) } })
      await tx.adminRecoveryCode.createMany({ data: recoveryCodes.map((value) => ({ userId: challenge.userId, codeHash: hashRecoveryCode(value) })) })
      await tx.mfaChallenge.delete({ where: { id: challenge.id } })
    })
    const jar = await cookies()
    jar.set('netmax_admin_mfa_challenge', '', { ...cookieOptions, maxAge: 0 })
    await createSession(challenge.userId)
    return json({ ok: true, recoveryCodes, enrollmentComplete: true })
  }

  const user = challenge.user
  let accepted = false
  if (/^\d{6}$/.test(code) && user.totpSecret) {
    accepted = (await verifyTotpAndConsume(user.id, decryptSecret(user.totpSecret), code, user.lastTotpCounter)) !== null
  } else if (user.mfaEnabled) {
    const recovery = await db().adminRecoveryCode.findFirst({
      where: { userId: user.id, codeHash: hashRecoveryCode(code), usedAt: null },
      select: { id: true },
    })
    if (recovery) {
      const consumed = await db().adminRecoveryCode.updateMany({
        where: { id: recovery.id, usedAt: null }, data: { usedAt: new Date() },
      })
      accepted = consumed.count === 1
    }
  }
  if (!accepted) {
    await recordChallengeFailure(challenge.id)
    throw new HttpError(401, 'Invalid verification code. Try again or use a recovery code.')
  }
  await clearChallenge()
  await createSession(user.id)
  return json({ ok: true, enrollmentComplete: false })
})
