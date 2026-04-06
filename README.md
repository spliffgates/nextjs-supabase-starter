# Next.js + Supabase Starter

A production-ready starter template with full authentication built in.

## What's Included

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- Supabase Auth (email/password) with `@supabase/ssr`
- Login and signup pages (dark navy + teal design)
- Protected routes via middleware
- Auto-created user profile row on signup
- Clean CLAUDE.md template for AI-assisted development

## Getting Started

```bash
# 1. Clone and install
git clone https://github.com/spliffgates/nextjs-supabase-starter.git my-app
cd my-app
npm install

# 2. Set up environment
cp .env.example .env.local
# Fill in your Supabase URL and keys in .env.local

# 3. Run the SQL in supabase/profiles-trigger.sql in your Supabase SQL editor

# 4. Start dev server
npm run dev
```

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your Project URL and anon key from Settings → API
3. Paste them into `.env.local`
4. Run `supabase/profiles-trigger.sql` in your project's SQL editor

## Deploy to Vercel

1. Push your repo to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. Add the three env vars from `.env.example`
4. Deploy — done

## Using with Claude Code

Before starting development, update `CLAUDE.md` with your app's specific context.
The more you fill in, the better Claude Code will understand your project.

## Project Structure

```
src/
  app/
    (app)/dashboard/  # Protected dashboard (placeholder)
    login/            # Login page + Server Action
    signup/           # Signup page + Server Action
  lib/supabase/       # Browser, server, and middleware clients
middleware.ts         # Session refresh + auth redirects
supabase/             # SQL files for Supabase setup
```
