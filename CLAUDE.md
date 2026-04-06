# [Your App Name] — Claude Code Context

Replace this file with your app's specific context before starting development.
The more detail you add here, the better Claude Code will understand your project.

## What This App Does

[Describe your app in 2-3 sentences. What problem does it solve? Who uses it?]

## Tech Stack

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Deployment:** Vercel
- **Icons:** lucide-react
- **Coaching/AI:** Anthropic Claude API (optional)

## Supabase Project

- **URL:** https://YOUR_PROJECT_ID.supabase.co
- **Project ID:** YOUR_PROJECT_ID
- **Region:** [your region]

## Project Structure

```
src/
  app/
    (app)/          # Auth-gated pages
      dashboard/    # Main app home
    login/          # Login page
    signup/         # Signup page
    api/            # API routes
  components/
    ui/             # Reusable UI components
  lib/
    supabase/
      client.ts     # Browser Supabase client
      server.ts     # Server Supabase client
      middleware.ts # Auth middleware
  types/
    index.ts        # App-level types
```

## Database Schema

[Document your tables here. Example:]

### profiles
- id UUID (PK, references auth.users)
- user_id UUID
- display_name TEXT
- created_at TIMESTAMPTZ

### [your tables]
- [columns]

## Key Design Decisions

[Document any non-obvious architectural choices here so Claude Code understands
why things are built the way they are.]

## Auth Flow

Uses Supabase Auth with email/password. On signup:
1. Supabase creates auth.users record
2. Database trigger auto-creates profiles row (see supabase/profiles-trigger.sql)
3. User is redirected to /dashboard (or /onboarding if you add that step)

IMPORTANT: Always use `@supabase/ssr` — NOT `@supabase/auth-helpers-nextjs`.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Design System

- **Background:** #0F1729 (dark navy)
- **Accent:** #14B8A6 (teal)
- **Text:** white / #94a3b8 (muted)
- **Font:** Inter
- **Icons:** lucide-react only
- Mobile-first, target 390px width

[Add your own design tokens here]

## Build Order

1. Auth — done (this starter)
2. Onboarding
3. [Add your features in the order you plan to build them]
