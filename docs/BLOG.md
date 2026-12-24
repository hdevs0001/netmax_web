# Netmax blog

## Environment variables (see `.env.example`)
| Variable | Used for |
| --- | --- |
| `SITE_URL` | Metadata and allowed request origin |
| `DATABASE_URL` | Neon pooled connection string (app) |
| `DIRECT_URL` | Neon direct connection string (migrations) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Signed image uploads |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` | Only while running `pnpm admin:create` |

## Local setup
    pnpm install
    cp .env.example .env.local      # fill in the values
    pnpm db:migrate
    ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a-long-password' pnpm admin:create
    pnpm typecheck
    pnpm dev

Sign in at `/admin-login`. Running `admin:create` again for the same email resets the password.

## Deploy (Vercel + Neon + Cloudinary)
1. Create a Neon database and copy the pooled and direct connection strings.
2. With those in `.env.local`, run `pnpm db:migrate`, then `pnpm admin:create`.
3. Add the variables (except `ADMIN_*`) in Vercel. Set `SITE_URL` to the live URL.
4. Deploy. The build command is `pnpm build`.
5. Sign in, publish a test article with a cover image and check `/blog`.

Run `pnpm db:migrate` before deploying any later schema change.

## Behaviour
- Drafts autosave. Published articles change only when you press **Update article**.
- All `/admin` pages require sign-in. Sessions last 12 hours.
- Login limit per 15 minutes: 5 per email and address, 20 per address, 50 per email.
- Behind a proxy other than Vercel, make sure it sets `x-real-ip`.
- The 5 MB upload limit is checked in the browser only.
- Images removed from articles stay in Cloudinary.
- The dashboard's blog visits chart is still sample data: there is no visit tracking.
