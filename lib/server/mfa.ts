import 'server-only'
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import * as OTPAuth from 'otpauth'
import QRCode from 'qrcode'
import { db } from './db'
import { HttpError } from './http'

export const MFA_CHALLENGE_COOKIE = 'netmax_admin_mfa_challenge'
const challengeCookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const, path: '/',
}
const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')

function encryptionKey() {
  const value = process.env.MFA_ENCRYPTION_KEY
  if (!value || !/^[a-f0-9]{64}$/i.test(value))
    throw new HttpError(503, 'MFA encryption is not configured. Set MFA_ENCRYPTION_KEY to 32 random bytes encoded as 64 hex characters.')
  return Buffer.from(value, 'hex')
}

export function encryptSecret(secret: string) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', encryptionKey(), iv)
  const ciphertext = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()])
  return [iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), ciphertext.toString('base64url')].join('.')
}

export function decryptSecret(value: string) {
  const [iv, tag, ciphertext] = value.split('.')
  if (!iv || !tag || !ciphertext) throw new HttpError(500, 'Stored MFA secret is invalid')
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey(), Buffer.from(iv, 'base64url'))
  decipher.setAuthTag(Buffer.from(tag, 'base64url'))
  return Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64url')), decipher.final()]).toString('utf8')
}

export function hashRecoveryCode(code: string) {
  return sha256(code.replace(/[\s-]/g, '').toUpperCase())
}

export function createRecoveryCodes() {
  return Array.from({ length: 10 }, () => {
    const raw = randomBytes(9).toString('hex').toUpperCase()
    return `${raw.slice(0, 6)}-${raw.slice(6, 12)}-${raw.slice(12)}`
  })
}

export function makeTotp(secret: string, email: string) {
  return new OTPAuth.TOTP({
    issuer: 'Netmax',
    label: email,
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(secret),
  })
}

export async function startChallenge(userId: string, purpose: 'LOGIN' | 'ENROLL') {
  const token = randomBytes(32).toString('base64url')
  const expiresAt = new Date(Date.now() + 5 * 60_000)
  await db().mfaChallenge.deleteMany({ where: { OR: [{ expiresAt: { lt: new Date() } }, { userId }] } })
  await db().mfaChallenge.create({
    data: { userId, purpose, tokenHash: sha256(token), expiresAt },
  })
  ;(await cookies()).set(MFA_CHALLENGE_COOKIE, token, { ...challengeCookieOptions, expires: expiresAt })
  return purpose
}

export async function readChallenge() {
  const token = (await cookies()).get(MFA_CHALLENGE_COOKIE)?.value
  if (!token) throw new HttpError(401, 'Your MFA challenge has expired. Sign in again.')
  const challenge = await db().mfaChallenge.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: true },
  })
  if (!challenge || challenge.expiresAt <= new Date() || challenge.attempts >= 5)
    throw new HttpError(401, 'Your MFA challenge has expired or is locked. Sign in again.')
  return challenge
}

export async function recordChallengeFailure(id: string) {
  const updated = await db().mfaChallenge.updateMany({
    where: { id, attempts: { lt: 5 }, expiresAt: { gt: new Date() } },
    data: { attempts: { increment: 1 } },
  })
  if (!updated.count) throw new HttpError(429, 'Too many verification attempts. Sign in again.')
}

export async function clearChallenge() {
  const jar = await cookies()
  const token = jar.get(MFA_CHALLENGE_COOKIE)?.value
  if (token) await db().mfaChallenge.deleteMany({ where: { tokenHash: sha256(token) } })
  jar.set(MFA_CHALLENGE_COOKIE, '', { ...challengeCookieOptions, maxAge: 0 })
}

export async function verifyTotpAndConsume(userId: string, secret: string, token: string, lastCounter: bigint | null): Promise<number | null> {
  if (!/^\d{6}$/.test(token)) return null
  const totp = makeTotp(secret, '')
  const nowCounter = Math.floor(Date.now() / 30_000)
  let matched: number | null = null
  for (const counter of [nowCounter - 1, nowCounter, nowCounter + 1]) {
    const expected = totp.generate({ timestamp: counter * 30_000 })
    const a = Buffer.from(expected)
    const b = Buffer.from(token)
    if (a.length === b.length && timingSafeEqual(a, b)) matched = counter
  }
  if (matched === null || (lastCounter !== null && BigInt(matched) <= lastCounter)) return null
  const result = await db().adminUser.updateMany({
    where: { id: userId, OR: [{ lastTotpCounter: null }, { lastTotpCounter: { lt: BigInt(matched) } }] },
    data: { lastTotpCounter: BigInt(matched) },
  })
  return result.count === 1 ? matched : null
}

export async function makeEnrollmentQr(secret: string, email: string) {
  const uri = makeTotp(secret, email).toString()
  return { uri, qrDataUrl: await QRCode.toDataURL(uri, { errorCorrectionLevel: 'M', margin: 2, width: 240 }) }
}

export { sha256 }
