This patch implements mandatory TOTP enrollment and MFA verification at admin login.
It does not push or commit anything to GitHub.
Apply from the repository root with: git apply --check netmax-admin-mfa.patch
Then: git apply netmax-admin-mfa.patch
Install dependencies with: pnpm install
Configure MFA_ENCRYPTION_KEY in .env.local before testing.
See docs/admin-mfa.md for local setup and limitations.
Review the patch before deploying; production readiness is not claimed.
