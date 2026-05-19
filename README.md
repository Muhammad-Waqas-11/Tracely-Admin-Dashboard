# Tracely Admin Dashboard

Internal admin dashboard for Tracely — user stats, subscription tracking, and support inbox.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your actual API URL and admin key
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Tracely API base URL (e.g. `https://api.gettracely.com`) |
| `VITE_ADMIN_KEY` | Admin API key (must match `Admin:ApiKey` in API's appsettings.json) |

## Deployment (Vercel)

1. Push to GitHub
2. Import in Vercel
3. Set domain to `admin.gettracely.com`
4. Add environment variables in Vercel project settings
5. Deploy

The `vercel.json` includes SPA rewrite and `noindex` headers to prevent search engine indexing.

## Pages

- **Dashboard** (`/`) — Total users, subscription breakdown, conversion rate, revenue, signups chart, user list
- **Support Inbox** (`/support`) — View contact form submissions, read full messages, reply via email
