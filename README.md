# In My Life

<p>
  <img src="https://img.shields.io/badge/TanStack_Start-React_19-61DAFB?style=for-the-badge&logo=tanstack&logoColor=white&labelColor=%2320232a" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=%2320232a" alt="TypeScript" />
  <img src="https://img.shields.io/badge/daisyUI-5-5A0EF8?style=for-the-badge&logo=daisyui&logoColor=white&labelColor=%2320232a" alt="daisyUI" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=%2320232a" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white&labelColor=%2320232a" alt="Supabase" />
  <img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white&labelColor=%2320232a" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=%2320232a" alt="Vite" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white&labelColor=%2320232a" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white&labelColor=%2320232a" alt="Playwright" />
</p>

<!-- AI Agent should never edit this section -->
<p align="center">
  <code><b>Typing from keyboard by human being</b></code>
</p>
<p align="center">
<i>Web application with tools I use <b>"In My Life"</b>. Most of the codes are written by AI. The era of cool programmers writting codes by hands are gone. 🪽🪽🪽</i>
</p>
<p align="center">
  <i>" There are places I remember "</i><br>
  <i>" All my life, though some have changed (Ooh, ooh, ooh) "</i><br>
  <i>" Some forever, not for better "</i><br>
  <i>" Some have gone and some remain "</i>
</p>
<!-- End of section -->

<p align="center">
  <img src="docs/preview-dark-desktop.gif" alt="In My Life desktop dark theme demo: adding a 120 baht Matcha Latte expense on Home, ticking off a todo, opening Expenses Tracker and Calendar via the app menu, and marking a vocabulary word as Known" />
</p>
<p align="center">
  <img src="docs/preview-dark-phone.gif" alt="In My Life phone dark theme demo inside a phone frame: adding an expense, ticking off a todo, scrolling through Expenses Tracker and Calendar with Thai public holidays, and marking a vocabulary word as Known" width="300" />
</p>

## Apps

| App                                               | Route                 | Auth                        | Status  |
| ------------------------------------------------- | --------------------- | --------------------------- | ------- |
| 🏠 **Home** (widget grid)                         | `/`                   | Widgets need sign-in        | ✅ Live |
| 💰 **Expenses Tracker** (tags, subscriptions)     | `/expenses-tracker`   | Required                    | ✅ Live |
| ✅ **Todos**                                      | `/todos`              | Required                    | ✅ Live |
| 💼 **Internship Tracker** (stages, due dates)     | `/internship-tracker` | Required                    | ✅ Live |
| 📅 **Calendar** (Thai holidays, events)           | `/calendar`           | Public; events need sign-in | ✅ Live |
| 📐 **Unit Converter** (units, currencies)         | `/unit-converter`     | Public                      | ✅ Live |
| 📖 **Vocabulary Builder** (word list, flashcards) | `/vocabulary-builder` | Required                    | ✅ Live |

The home page is a phone-home-screen style grid of widgets (Quick add, Todos, This month, Today, Upcoming). Tap **Edit** to drag, resize, remove or add widgets, and to pick each app card's color (themed, fixed or custom). Layout and colors are saved per user.

### AI agents

AI agents such as Claude can read, add and change your data by chat, but never delete it. In Claude, add a custom connector with the address `https://<your site>/mcp`, sign in and tap **Allow**. Any agent that supports remote MCP servers with OAuth works the same way, for example Antigravity (**Plugins → Installed → MCP Servers**) or OpenCode (`mcp` in `opencode.jsonc`). Connected agents are listed under **Settings → AI agents**, where you can disconnect them. See [Let AI agents connect](#5-let-ai-agents-connect-optional) for the setup.

## Tech Stack

| Technology               | Usage                                                                  |
| ------------------------ | ---------------------------------------------------------------------- |
| **TanStack Start**       | React 19, SSR, file-based routing via `src/routes/`                    |
| **TypeScript**           | Strict mode, `verbatimModuleSyntax`, `noUnusedLocals`                  |
| **daisyUI 5**            | UI components, class-based theme switching via `data-theme`            |
| **Tailwind CSS v4**      | Styling — `@import "tailwindcss"` in `src/styles.css`                  |
| **Catppuccin daisyUI**   | 4 custom themes (Latte/Frappe/Macchiato/Mocha) in `src/themes/`        |
| **Lucide React**         | Icons                                                                  |
| **framer-motion**        | Component animations                                                   |
| **recharts**             | Expense charts                                                         |
| **@dnd-kit**             | Drag-to-reorder home widgets                                           |
| **react-day-picker v10** | Date picker in expense forms                                           |
| **Supabase**             | Auth (Google OAuth) + PostgreSQL database                              |
| **TanStack Query**       | Data fetching + mutations with auto cache invalidation                 |
| **Vite 8**               | Build tool                                                             |
| **Vitest + Playwright**  | Unit tests + E2E tests                                                 |
| **PWA**                  | `public/sw.js` (production only) caches hashed assets, fonts and icons |
| **Cloudflare Workers**   | Deploy target via `@cloudflare/vite-plugin` + `wrangler`               |

## Quick Start

```bash
git clone <repo>
cd in-my-life
npm install
```

Create `.env` (git ignores it; see [Keys and services](#keys-and-services)):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_KEY=your_publishable_key
# Optional: pictures in the Vocabulary Builder
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

```bash
npm run dev
```

## Keys and services

| Name                    | Needed for                                                                                 | Where it goes                                                                        | Get it from                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `VITE_SUPABASE_URL`     | Everything signed in                                                                       | `.env`, and a GitHub repository secret                                               | Supabase → Project Settings → API                                                                                                          |
| `VITE_SUPABASE_KEY`     | Everything signed in (the publishable key, safe in the browser)                            | `.env`, and a GitHub repository secret                                               | Supabase → Project Settings → API                                                                                                          |
| `UNSPLASH_ACCESS_KEY`   | Vocabulary Builder photos (optional; without it, words show only Wikimedia photos or none) | `.env`, and a Cloudflare secret. Never with a `VITE_` prefix, which would publish it | [unsplash.com/developers](https://unsplash.com/developers): create an app and copy its Access Key. The demo key allows 50 requests an hour |
| `CLOUDFLARE_API_TOKEN`  | Deploying from GitHub                                                                      | GitHub repository secret                                                             | Cloudflare → My Profile → API Tokens, with the "Edit Cloudflare Workers" template                                                          |
| `CLOUDFLARE_ACCOUNT_ID` | Deploying from GitHub                                                                      | GitHub repository secret                                                             | Cloudflare dashboard → Workers & Pages (right side)                                                                                        |

`VITE_` values are built into the page, so they are set at build time (`.env` locally, GitHub secrets in the workflow), not as Cloudflare secrets. `UNSPLASH_ACCESS_KEY` is read by the server when it runs, so the deployed Worker needs it as a Cloudflare secret:

```bash
npx wrangler secret put UNSPLASH_ACCESS_KEY
```

Google sign-in needs a Google OAuth client ID and secret too; they go in Supabase, not in this app (see [Enable Google Auth](#4-enable-google-auth)).

These services need no key: [freedictionaryapi.com](https://freedictionaryapi.com) (word meanings, 1,000 requests an hour), [Wikimedia Commons](https://commons.wikimedia.org) (second word photos, 200 requests a minute for each person) and [Frankfurter](https://frankfurter.dev) (exchange rates). The word lists and their English and Thai meanings ship with the app.

## Prerequisites — Supabase Setup

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a project, then copy your project URL and publishable anon key from **Project Settings → API**.

### 2. Create the database tables

Every table has a `user_id uuid default auth.uid()` column and row-level security that limits each user to their own rows. Create them in the Supabase SQL editor (or ask an AI with the Supabase MCP to match the app's queries in `src/queries/`):

| Table                 | Columns                                                                                                                                                                                                                | Used by                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `todos`               | id, name, is_done, user_id, created_at                                                                                                                                                                                 | Todos                       |
| `expenses`            | id, user_id, amount, description, category, date, type (`income`/`expense`), created_at                                                                                                                                | Expenses Tracker            |
| `tags`                | id, user_id (null = universal tag), name, icon, logo_url, created_at; unique on owner + lower(name)                                                                                                                    | Expense tags                |
| `expense_tags`        | expense_id, tag_id (both cascade)                                                                                                                                                                                      | Tags on transactions        |
| `calendar_events`     | id, user_id, title, date, end_date, start_time, end_time, color, note, repeats_yearly, created_at                                                                                                                      | Calendar                    |
| `calendar_tags`       | id, user_id, name, icon, color, created_at                                                                                                                                                                             | Calendar event tags         |
| `calendar_event_tags` | event_id, tag_id                                                                                                                                                                                                       | Tags on events              |
| `home_layouts`        | user_id (primary key), widgets jsonb, columns (unused)                                                                                                                                                                 | Home widget grid            |
| `vocabulary_words`    | user_id and word (primary key), status (`known`/`learning`/`later`/`unmarked`), meaning, image jsonb, due_at, interval_days, ease, reviews, lapses, thai (the user's own, may be null), note (may be null), created_at | Vocabulary Builder          |
| `word_pictures`       | scene and source (`unsplash`/`wikimedia`; primary key), pictures jsonb, created_at; shared by all users, add and read only                                                                                             | Vocabulary Builder pictures |
| `app_colors`          | user_id (primary key), colors jsonb                                                                                                                                                                                    | Home app card colors        |

Notes:

- **Tags:** universal tags (`user_id` null) are visible to everyone and read-only in the app; you add them in Supabase (for example 7-Eleven, Grab, Cash, Mobile Banking). A tag has either a provided `icon` or a `logo_url` image link.
- **Colors:** `calendar_events.color` and `calendar_tags.color` accept the named colors (`primary`, `secondary`, `accent`, `success`, `info`, plus the older `red`, `orange`, `yellow`, `brown`, `slate`) or a custom `#rrggbb`.
- **Dates** are `YYYY-MM-DD`; parse them with `parseLocalDate()` in `src/components/expenses/types.ts`, not `new Date()`.

**Subscriptions (optional):** run the whole of [`sql/subscriptions.sql`](sql/subscriptions.sql) once in the SQL editor, after the tables above. It creates `subscriptions` and `subscription_payments` with their row security, adds `expenses.from_subscription`, and starts the daily job (pg_cron) that adds the expenses. Its last section undoes it.

**Internship Tracker:** run the whole of [`sql/internships.sql`](sql/internships.sql) once in the SQL editor. It creates `internship_applications` with its row security. Then run [`sql/internships-priority.sql`](sql/internships-priority.sql), which adds the priority stars. Until then the app says that it is not set up, and nothing else changes.

**Vocabulary leaderboard (optional):** run the whole of [`sql/leaderboard.sql`](sql/leaderboard.sql) once in the SQL editor. It creates `leaderboard_profiles` with its row security, and the two functions that show the words of people who chose a nickname to each other. Until then the leaderboard is hidden. Its last section undoes it.

### 3. Enable Row-Level Security

For each table, enable RLS and add select, insert, update and delete policies on `user_id`. Write `(select auth.uid())`, which is looked up once per query rather than once per row, and index `user_id` unless it leads the primary key. The pattern, shown for `todos`:

```sql
alter table todos enable row level security;

create policy "Users can view their own todos" on todos
  for select using ((select auth.uid()) = user_id);
create policy "Users can insert their own todos" on todos
  for insert with check ((select auth.uid()) = user_id);
create policy "Users can update their own todos" on todos
  for update using ((select auth.uid()) = user_id);
create policy "Users can delete their own todos" on todos
  for delete using ((select auth.uid()) = user_id);
```

Differences: `word_pictures` has no `user_id`; signed-in users can select and insert, never update or delete. `tags` also lets everyone select rows where `user_id is null`, and only the owner can change their own. `expense_tags`, `calendar_event_tags` are limited to links whose parent event or expense belongs to the user.

### 4. Enable Google Auth

In Supabase Dashboard → **Authentication → Providers**, enable Google and add your Google OAuth client ID and secret from the [Google Cloud Console](https://console.cloud.google.com/). Set the redirect URL to `{your-site}/auth/callback`.

---

### 5. Let AI agents connect (optional)

1. Run this in the SQL editor, so that agents can add and change but not delete. Tokens given to agents have a `client_id`; the app's own sessions do not:

```sql
do $$
declare t text;
begin
  foreach t in array array['expenses', 'todos', 'calendar_events', 'vocabulary_words', 'tags', 'calendar_tags', 'home_layouts', 'app_colors'] loop
    execute format('create policy "Agents cannot delete" on public.%I as restrictive for delete to authenticated using ((select auth.jwt() ->> ''client_id'') is null)', t);
  end loop;
  foreach t in array array['tags', 'calendar_tags', 'home_layouts', 'app_colors', 'word_pictures'] loop
    execute format('create policy "Agents cannot add" on public.%I as restrictive for insert to authenticated with check ((select auth.jwt() ->> ''client_id'') is null)', t);
  end loop;
  foreach t in array array['tags', 'calendar_tags', 'home_layouts', 'app_colors'] loop
    execute format('create policy "Agents cannot change" on public.%I as restrictive for update to authenticated using ((select auth.jwt() ->> ''client_id'') is null)', t);
  end loop;
end $$;
```

2. In **Authentication → OAuth Server**, turn on the OAuth server, set the authorization path to `/oauth/consent`, and turn on dynamic client registration.
3. In **Authentication → URL Configuration**, set the Site URL to your live address.

## Implementation Guides

### Google OAuth

**How it works:** Three pieces — a client-side Supabase instance, a provider component that listens for auth state changes, and a server-side client that reads cookies.

1. **Browser client** (`src/utils/supabase.ts`) — `createBrowserClient` with your project URL + anon key
2. **AuthProvider** (`src/components/auth-provider.tsx`) — wraps the app tree, listens to `supabase.auth.onAuthStateChange`, exposes `signInWithGoogle()` / `signOut()` via `useAuth()` hook. On Supabase's `SIGNED_OUT` event it clears the query cache and reruns the route guards.
3. **Server client** (`src/utils/supabase-server.ts`) — `createServerClient` that reads cookies via `getRequest()` and writes them via `setCookie()`
4. **Login page** (`src/routes/auth/login.tsx`) — calls `signInWithGoogle()` which triggers Supabase's OAuth flow
5. **Callback handler** (`src/routes/auth/callback.tsx`) — extracts `?code=` from URL, calls `exchangeCodeForSession()`, redirects to `/`

### Protecting a Route

1. Import `requireAuth` from `src/lib/auth.ts`
2. Call it in the route's `beforeLoad`:

```tsx
export const Route = createFileRoute('/todos')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: Todos,
})
```

`requireAuth()` redirects to `/auth/login` if nobody is signed in. For the first page, rendered on the server, it asks Supabase who the user is. When moving between pages in the browser, it only reads the saved session, which is instant. That check does not protect the data; row-level security does, so every table needs it.

### Building a CRUD Feature (Todos Reference)

The todos feature is the simplest CRUD in the project. Pattern:

1. **Types** (`src/components/todos/types.ts`) — `Todo` interface matching the DB schema
2. **Query options** (`src/queries/todos.ts`) — `todosQueryOptions` defines the query key `['todos']` and fetcher. Mutation hooks (`useCreateTodo`, `useUpdateTodo`, `useToggleTodo`, `useDeleteTodo`) call Supabase methods and invalidate `['todos']` on success.
3. **Route** (`src/routes/todos.tsx`) — calls `requireAuth()` in `beforeLoad`, renders `<TodoForm>` + `<TodoItem>` list, wires mutations to form submit/button click handlers
4. **Components** — `<TodoForm>` (text input + add button), `<TodoItem>` (name + toggle checkbox + edit/delete buttons + inline edit form), `<DeleteDialog>` (modal confirmation using daisyUI `<dialog>`)

**Key TanStack Query pattern:**

```tsx
// In queries/todos.ts
export const todosQueryOptions = queryOptions({
  queryKey: ['todos'],
  queryFn: async () => {
    const { data } = await supabase.from('todos').select('*')
    return data as Todo[]
  },
})

export function useCreateTodo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (name: string) => {
      await supabase.from('todos').insert({ name })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })
}

// In route/component
const { data: todos } = useQuery(todosQueryOptions)
const createTodo = useCreateTodo()
createTodo.mutate('Buy groceries')
```

### Theme and Font Switching

1. **Themes are loaded** in `src/styles.css` via daisyUI's `@plugin "daisyui" { themes: all }` plus the Catppuccin plugins and our own (Punpun, Punpun Dark, P2SK8 Cobalt)
2. **Switching** happens by setting `data-theme` on `<html>`; the saved name lives in `localStorage` key `theme`
3. **No flash** — an inline script in `src/lib/head.ts` reads `theme` and `font-pair` before React hydrates
4. **Selector UI** — Settings (modal from the navbar gear, or `/settings`) shows the current theme and font on a button; tapping it opens a modal (`src/components/shared/choice-modal.tsx`). Each theme shows its own palette (primary, secondary, accent, neutral) and each font previews itself
5. **Fonts** — pairs are defined once in `src/lib/fonts.ts` (name, Google Fonts URL, display and body stacks), which feeds the selector and the early loader. A new pair also needs a `[data-font-pair="id"]` rule in `src/styles.css`
6. **Adding a Catppuccin variant** — create a file like `src/themes/catppuccin-latte.ts` that exports `createCatppuccinPlugin('latte')`, then add `@plugin "./themes/catppuccin-latte.ts"` in `styles.css`
7. **Colors** — keep every color readable on light and dark themes: prefer daisyUI tokens, and use `light-dark()` rather than Tailwind `dark:` for fixed hues (see `AGENTS.md`)

## Motion & Animations

### Architecture

Animations use **framer-motion** for JS-driven component animations and **Tailwind/daisyUI CSS transitions** for hover/active states. The two layers are independent — framer-motion never replaces daisyUI classes.

### What animates

| Pattern                     | Location                                                             | Mechanism                                                                    |
| --------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **List add/remove/reorder** | `expenses-tracker/index.tsx`, `todos.tsx`                            | `AnimatePresence mode="popLayout"` + `motion.div layout` on each item        |
| **View/edit toggle**        | `expense-item.tsx`, `todo-item.tsx`                                  | `AnimatePresence mode="wait"` with fade-up keyed children                    |
| **Dropdown menus**          | `expense-form.tsx`, `expense-item.tsx`, `expenses-tracker/index.tsx` | `AnimatePresence` with `opacity` + `scale` + `y`                             |
| **Count-up numbers**        | `month-summary.tsx` → `animated-number.tsx`                          | `AnimatedNumber` component using `animate` + `useMotionValue`/`useTransform` |
| **Progress bars**           | `summary-dashboard.tsx`                                              | `motion.div` animating `width` from `0` → target `%`                         |
| **Skeleton loaders**        | `expenses-tracker/index.tsx`, `todos.tsx`                            | `motion.div` with staggered `delay` for sequential fade-in                   |
| **Empty states**            | `expenses-tracker/index.tsx`, `todos.tsx`                            | `motion.div` fade-up on mount                                                |
| **Error shake**             | `expense-form.tsx`                                                   | CSS `animate-shake` utility class                                            |
| **Hover/active**            | All interactive elements                                             | Tailwind `transition-all duration-200` + `hover:-translate-y-0.5` etc.       |
| **Scroll shadow**           | `navbar.tsx`                                                         | Conditional `shadow-sm` class on `window.scrollY > 50`                       |

### What does NOT animate (and why)

- **Route transitions** — were removed due to SSR hydration flicker (framer-motion `initial` styles clash with server-rendered DOM). Navigation is instant.
- **Page entrance animations** (home card stagger, CuteCat slide-up) — removed for same SSR flash reason.

### Reduce motion

The **Reduce motion** toggle in Settings → Accessibility controls two layers:

1. **framer-motion** — `<MotionConfig reducedMotion="always">` tells framer-motion to skip all JS animations and snap to final state instantly. When OFF, uses `"user"` (respects OS `prefers-reduced-motion`).
2. **CSS** — `[data-reduced-motion="true"]` on `<html>` applies `animation: none !important; transition: none !important` to all elements, disables smooth scrolling, and hides the cat's blinking eyelids.

The `<ReducedMotionProvider>` in `reduced-motion-provider.tsx` handles persistence (`localStorage` key `reducedMotion`) and hydration-safe initialization (reads storage in `useEffect` to avoid SSR mismatch). An inline script in `__root.tsx` reads the value before React hydrates to set `data-reduced-motion` immediately.

### Styling react-day-picker

In `src/styles.css`, DayPicker accent colors are mapped to daisyUI CSS variables:

```css
--rdp-accent-color: var(--color-primary);
--rdp-background-color: var(--color-base-200);
```

This makes the date picker automatically adapt to whichever theme is active.

### Deploying to Cloudflare Workers

Every push to `main` runs `.github/workflows/deploy.yml`: type check, unit tests, then deploy. It needs the repository secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY`. To deploy by hand:

1. Config is in `wrangler.jsonc` — sets `compatibility_date` and `nodejs_compat` flag
2. The Cloudflare Vite plugin (`vite.config.ts`) handles the build integration
3. Deploy with:

```bash
npm run build
npx wrangler deploy
```

For keys, see [Keys and services](#keys-and-services): `VITE_` values must be in `.env` when you build, and server secrets such as `UNSPLASH_ACCESS_KEY` are set with `npx wrangler secret put`.

## Scripts

| Command                   | Description                               |
| ------------------------- | ----------------------------------------- |
| `npm run dev`             | Vite dev server on :3000                  |
| `npm run build`           | Production build                          |
| `npm run preview`         | Preview production build                  |
| `npm run test`            | Vitest (unit tests)                       |
| `npm run test:e2e`        | Playwright (headless)                     |
| `npm run test:e2e:ui`     | Playwright with UI                        |
| `npm run lint`            | ESLint                                    |
| `npm run format`          | Prettier + ESLint fix                     |
| `npm run deploy`          | Build + wrangler deploy                   |
| `npm run generate-routes` | Regenerate route tree after adding routes |

## Architecture diagram

![Architecture of In My Life: the browser app, the Cloudflare Worker with its MCP server, Supabase, AI agents and outside services, with arrows showing what moves between them](docs/architecture.png)

The Cloudflare Worker serves the first page. After that, the browser reads and saves data directly in Supabase, where row security protects each user's data. AI agents connect through the MCP server.

To edit the diagram, open [architecture.excalidraw](docs/architecture.excalidraw) in Excalidraw.
