# In My Life — Agent Guide

## Stack

- **Framework**: TanStack Start (React 19, SSR, file-based routing)
- **Package manager**: npm (despite `pnpm` field in package.json)
- **Styling**: Tailwind CSS v4 — `@import "tailwindcss"` in `src/styles.css` (not v3 `@tailwind` directives)
- **Icons**: `lucide-react`
- **Deploy target**: Cloudflare Workers

## Key commands

```bash
npm run dev          # Vite dev server on :3000
npm run build        # production build
npm run preview      # preview production build
npm run test         # vitest run
npm run lint         # eslint (tanstack config)
npm run format       # prettier --write . && eslint --fix
npm run check        # prettier --check .
npm run deploy       # npm run build && wrangler deploy
npm run generate-routes  # tsr generate (regenerate route tree)
```

Route tree generation (`npm run generate-routes`) is needed after adding/renaming routes. The generated file `src/routeTree.gen.ts` is read-only — do not edit manually.

## Path aliases

Both `#/*` and `@/*` map to `./src/*`.

## Code conventions

- **Prettier**: no semicolons, single quotes, trailing commas everywhere
- **ESLint**: `@tanstack/eslint-config` (strict TS, import sorting, etc.)
- **TypeScript**: strict mode, `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`
- **Module system**: ESM (`"type": "module"`)

## Project structure

```
src/
  routes/              # file-based routes (TanStack Router)
    __root.tsx         # root layout with Navbar, Devtools, AuthProvider wrapper
    index.tsx          # public route / — Beatles "In My Life" lyrics
    auth/
      login.tsx        # Google sign-in page
      callback.tsx     # OAuth redirect handler
  components/
    auth-provider.tsx  # AuthContext with useAuth() hook
    navbar.tsx         # responsive daisyUI navbar, auth-aware
  lib/
    auth.ts            # server fn: getUser(), requireAuth()
  utils/
    supabase.ts        # browser Supabase client (createBrowserClient)
    supabase-server.ts # server Supabase client (uses getRequest/setCookie)
  router.tsx           # router factory
  routeTree.gen.ts     # auto-generated — do not edit
  styles.css           # Tailwind v4 import + global styles
```

## Authentication (Supabase, Google-only)

- **Provider**: `AuthProvider` in `__root.tsx` wraps the app tree
- **Client**: `createBrowserClient` from `@supabase/ssr` in `src/utils/supabase.ts`
- **Server**: `createServerClient` from `@supabase/ssr` in `src/utils/supabase-server.ts` (reads cookies via `getRequest()`)
- **Server function**: `getUser()` in `src/lib/auth.ts` — call this in route loaders/beforeLoad
- **Route guard**: `requireAuth()` in `src/lib/auth.ts` — throws redirect to `/auth/login` if not authenticated
- **Opt-in protection**: Import `requireAuth` and call it in a route's `beforeLoad`; public by default
- **Auth state**: `useAuth()` hook exposes `user`, `isAuthenticated`, `isPending`, `signInWithGoogle()`, `signOut()`
- **Flow**: `/auth/login` → Google OAuth → `/auth/callback` exchanges code → sets cookies → redirects to `/`

## Architecture notes

- Root layout wraps app in `<AuthProvider>` → `<Navbar>` + `<main>` (flex column, `min-h-dvh`)
- Routes use `createFileRoute('/path')` pattern
- `createServerFn` with `getRequest()`/`setCookie()` is used for server-side Supabase operations
- No tests or CI workflows exist yet

## Mobile-first design (target viewport: 360px)

- Tailwind v4 is mobile-first by default; base (no prefix) = mobile, then `sm:`, `md:`, `lg:`, etc.
- Navbar fits within 360px with compact padding (`px-3`), expands on `md:` (`px-6`)
- All pages use responsive padding (`p-4 md:p-8` / `px-4 md:px-8`)
- Typography: `text-xs md:text-sm` / `text-sm md:text-base` / `text-base md:text-lg`
- Bottom nav bar pattern for future mobile tabs if needed
- Interactive elements use daisyUI `btn-xs md:btn-sm` sizing — touch-friendly on mobile

## TanStack Query

- **Setup**: `QueryClient` created in `src/router.tsx` with 5-min staleTime, integrated via `setupRouterSsrQueryIntegration` (auto-wraps with `QueryClientProvider`)
- **Devtools**: `ReactQueryDevtools` added to the devtools panel in `__root.tsx`
- **Usage**: Use `useQuery`/`useMutation` hooks anywhere in the component tree — provider is already active
