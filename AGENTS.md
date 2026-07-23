# In My Life — Agent Guide

## Stack

- **Framework**: TanStack Start (React 19, SSR, file-based routing)
- **Package manager**: npm (despite `pnpm` field in package.json)
- **Styling**: Tailwind CSS v4 — `@import "tailwindcss"` in `src/styles.css` (not v3 `@tailwind` directives)
- **Components**: daisyUI 5 — class-based theme switching via `data-theme` attribute
- **Icons**: `lucide-react`
- **Date picker**: `react-day-picker` v10 — styled via CSS custom properties mapped to daisyUI theme vars
- **Themes**: Catppuccin (Latte/Frappe/Macchiato/Mocha) via `@catppuccin/daisyui` plugin wrappers in `src/themes/`
- **Typography**: `@tailwindcss/typography` (`.prose` class available)
- **Deploy target**: Cloudflare Workers via `@cloudflare/vite-plugin` + `wrangler`

## Key commands

```bash
npm run dev              # Vite dev server on :3000
npm run build            # production build
npm run preview          # preview production build
npm run test             # vitest run (alias for test:unit)
npm run test:unit        # vitest run
npm run test:e2e         # playwright test (headless)
npm run test:e2e:ui      # playwright test --ui
npm run lint             # eslint
npm run format           # prettier --write . && eslint --fix
npm run check            # prettier --check .
npm run deploy           # npm run build && wrangler deploy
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
  components/
    auth-provider.tsx           # AuthContext with useAuth() hook
    coming-soon.tsx             # Shared ComingSoon placeholder
    navbar.tsx                  # Responsive daisyUI navbar, auth-aware, theme selector
    expenses/
      types.ts                  # Expense interface, categories, icons, colors, currency
      expense-form.tsx          # Quick-add form with React DayPicker
      expense-item.tsx          # Transaction card + inline edit form
      filter-bar.tsx            # Category dropdown + always-visible search
      month-summary.tsx         # Month navigation + income/expense/total
      summary-dashboard.tsx     # Donut charts + category breakdown list
      delete-dialog.tsx         # Modal confirm dialog
    todos/
      types.ts                  # Todo interface
      todo-form.tsx             # Add todo form
      todo-item.tsx             # Todo row + inline edit
      delete-dialog.tsx         # Modal confirm dialog
    __tests__/                  # Vitest unit tests organized by component
  hooks/
    use-click-outside.ts        # Generic click-outside detection
    use-month-params.ts         # Month navigation + monthly aggregation logic
  lib/
    auth.ts                     # Server fn: getUser(), requireAuth()
  queries/
    expenses.ts                 # expensesQueryOptions + CRUD mutation hooks
    todos.ts                    # todosQueryOptions + CRUD mutation hooks
  routes/
    __root.tsx                  # Root layout — AuthProvider, Navbar, Devtools, 404
    index.tsx                   # Home page — 4 app cards (Expenses, Vocabulary, Calendar, Todos)
    settings.tsx                # Theme showcase — all daisyUI component variants
    todos.tsx                   # Todos CRUD (requireAuth)
    vocabulary-builder.tsx      # ComingSoon
    calendar.tsx                # ComingSoon
    auth/
      login.tsx                 # Google sign-in page
      callback.tsx              # OAuth redirect handler
    expenses-tracker/
      index.tsx                 # Full expenses tracker (requireAuth)
      summary.tsx               # Summary dashboard full-page view (requireAuth)
  themes/
    catppuccin-latte.ts         # Catppuccin Latte — createCatppuccinPlugin('latte')
    catppuccin-frappe.ts        # Catppuccin Frappé
    catppuccin-macchiato.ts     # Catppuccin Macchiato
    catppuccin-mocha.ts         # Catppuccin Mocha
  utils/
    supabase.ts                 # Browser Supabase client (createBrowserClient)
    supabase-server.ts          # Server Supabase client (uses getRequest/setCookie)
  router.tsx                    # Router factory — QueryClient, SSR query integration
  routeTree.gen.ts              # Auto-generated — do not edit
  styles.css                    # Tailwind v4 + daisyUI + custom styles
  test-setup.ts                 # Vitest global setup (jest-dom matchers + cleanup)
```

## Authentication (Supabase, Google-only)

- **Provider**: `AuthProvider` in `src/components/auth-provider.tsx` wraps the app tree in `__root.tsx`
- **Client**: `createBrowserClient` from `@supabase/ssr` in `src/utils/supabase.ts`
- **Server**: `createServerClient` from `@supabase/ssr` in `src/utils/supabase-server.ts` (reads/writes cookies via `getRequest()`/`setCookie()`)
- **Server function**: `getUser()` in `src/lib/auth.ts` — call this in route loaders/beforeLoad
- **Route guard**: `requireAuth()` in `src/lib/auth.ts` — throws redirect to `/auth/login` if not authenticated
- **Opt-in protection**: Import `requireAuth` and call it in a route's `beforeLoad`; public by default
- **Auth state**: `useAuth()` hook exposes `user`, `isAuthenticated`, `isPending`, `signInWithGoogle()`, `signOut()`
- **Sign out**: Clears query cache via `queryClient.clear()`
- **Flow**: `/auth/login` → Google OAuth → `/auth/callback` exchanges code → sets cookies → redirects to `/`

## TanStack Query

- **Setup**: `QueryClient` in `src/router.tsx` with 5-min staleTime, `setupRouterSsrQueryIntegration` (auto-wraps with `QueryClientProvider`)
- **Devtools**: `ReactQueryDevtools` in `__root.tsx` (bottom-right panel)
- **Query factories**: `src/queries/expenses.ts` (`queryOptions` + `useCreateExpense`/`useUpdateExpense`/`useDeleteExpense`), `src/queries/todos.ts` (same pattern)
- **Keys**: `['todos']` and `['expenses']` — all mutations invalidate their query on success
- **Usage**: Use `useQuery`/custom mutation hooks anywhere in the component tree

## Styling & Theming

- **daisyUI 5**: All built-in themes can be used. Theme switching via `data-theme` attribute on `<html>`.
- **Catppuccin themes**: 4 variants defined as daisyUI plugins in `src/themes/`. Used via `data-theme="catppuccin-latte"` etc.
- **Theme persistence**: Theme name stored in `localStorage` key `'theme'`. An inline script in `__root.tsx` reads it before React hydrates to prevent flash.
- **Theme selector**: In navbar dropdown — scrollable vertical list of all available themes.
- **DayPicker styling**: Accent colors mapped to daisyUI CSS vars via `--rdp-accent-color` and `--rdp-background-color`.
- **Utilities**: `@tailwindcss/typography` (`.prose`), subtle SVG noise overlay in `styles.css`.

## Expenses tracker

- **Route**: `/expenses-tracker` (requireAuth) — full-page single-page app within route
- **Features**: Month navigation (prev/next), add/edit/delete transactions, filter by category, search by description, sort (newest/oldest/highest/lowest), summary sidebar with donut charts
- **Data**: Each expense has: id, description, amount, category, date, type (income/expense)
- **Currency**: Thai Baht (฿) — `formatCurrency()` in `src/components/expenses/types.ts`
- **Categories**: Income (Salary, Freelance, Investment, Gift, Refund) + Expense (Food, Transport, Utilities, Entertainment, Shopping, Health, Necessities, Education, Other) — each with a distinct color + Lucide icon
- **DayPicker**: Used in add/edit forms; styled per daisyUI theme via CSS custom properties
- **Summary dashboard**: Full-page route at `/expenses-tracker/summary` with pie/donut charts + category breakdown

## Testing

- **Unit tests**: Vitest with `jsdom` environment, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`
- **Setup file**: `src/test-setup.ts` (imports jest-dom matchers, configures cleanup)
- **Config**: `vite.config.ts` — disables Cloudflare + TanStack Start plugins during `VITEST`; test pattern `src/**/*.test.{ts,tsx}`
- **E2E tests**: Playwright — Chromium only, `e2e/` directory, auto-starts dev server
- **Coverage**: Components have unit tests; routes have smoke/E2E tests

## Architecture notes

- Root layout (`__root.tsx`) wraps app in `<AuthProvider>` → `<Navbar>` + `<main>` (flex column, `min-h-dvh`)
- **No footer.** Do not add a footer to any layout or page.
- Routes use `createFileRoute('/path')` pattern; private routes call `requireAuth()` in `beforeLoad`
- `createServerFn` with `getRequest()`/`setCookie()` for server-side Supabase operations
- Router (`src/router.tsx`) has `scrollRestoration: true`, `defaultPreload: 'intent'`, `defaultPreloadStaleTime: 0`
- `vite.config.ts` conditionally disables Cloudflare + TanStack Start plugins when `VITEST` env is set
- `wrangler.jsonc` is the deploy config — `compatibility_date: "2025-09-02"`, `nodejs_compat` flag

## Mobile-first design (target viewport: 360px)

- Tailwind v4 is mobile-first by default; base (no prefix) = mobile, then `sm:`, `md:`, `lg:`, etc.
- Navbar fits within 360px with compact padding (`px-3`), expands on `md:` (`px-6`)
- All pages use responsive padding (`p-4 md:p-8` / `px-4 md:px-8`)
- Typography: `text-xs md:text-sm` / `text-sm md:text-base` / `text-base md:text-lg`
- Bottom nav bar pattern for future mobile tabs if needed
- Interactive elements use daisyUI `btn-xs md:btn-sm` sizing — touch-friendly on mobile
