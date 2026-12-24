# Netmax admin MFA — local setup

This patch changes the existing custom admin login to require TOTP before an admin session is issued. Password verification creates only a five-minute, single-use MFA challenge. Accounts without MFA are forced through enrollment on their next login.

## Install and migrate

```bash
pnpm install
pnpm exec prisma generate
pnpm db:migrate
pnpm typecheck
pnpm build
```

`pnpm-lock.yaml` is intentionally not rewritten by this patch. Run `pnpm install` to update it locally.

## Required environment variable

Generate a 32-byte AES-256-GCM key:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Put the result in `.env.local` as `MFA_ENCRYPTION_KEY=...`. Keep it server-only and back it up securely. Losing it makes enrolled authenticator secrets undecryptable. Never commit the real value.

## Local test

1. Start PostgreSQL and configure `DATABASE_URL` and `DIRECT_URL`.
2. Apply migrations and generate Prisma Client.
3. Run `pnpm admin:create` if no admin exists.
4. Run `pnpm dev`, open `/admin-login`, and sign in.
5. First login requires authenticator enrollment. Scan the QR code, enter a current six-digit code, and save the one-time recovery codes.
6. Sign out and sign in again to test the normal TOTP flow. Use one recovery code to test single-use recovery.

## Security notes

- Existing `AdminSession` rows are deleted by the migration, and `getAdmin()` rejects sessions unless MFA is enabled.
- TOTP secrets are encrypted with AES-256-GCM. Recovery codes are stored as SHA-256 hashes.
- The challenge cookie is HttpOnly, SameSite=Strict and expires after five minutes. Challenges are single-use and limited to five failed attempts.
- This implementation uses a small ±1 TOTP time-step window and stores the last accepted counter to prevent replay.
- This patch covers mandatory enrollment and login verification. A self-service security settings screen for disabling MFA and regenerating recovery codes, plus a dedicated audit-event model and automated integration tests, are not included in this initial patch and should be completed before production rollout.
