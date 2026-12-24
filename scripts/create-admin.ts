/** Creates an admin, or resets the password and signs out existing sessions. */
import { config } from 'dotenv'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../lib/generated/prisma/client'
import { hashPassword } from '../lib/server/password'

config({ path: ['.env.local', '.env'], quiet: true })

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password || password.length < 12)
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)')
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })
  const data = { name: process.env.ADMIN_NAME || 'Netmax Admin', passwordHash: await hashPassword(password) }
  const user = await db.adminUser.upsert({ where: { email }, create: { email, ...data }, update: data })
  await db.adminSession.deleteMany({ where: { userId: user.id } })
  await db.$disconnect()
  console.log(`Admin ready: ${email}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
