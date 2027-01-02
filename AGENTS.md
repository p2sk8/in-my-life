# In My Life — Agent Guide

## Stack

- **Framework**: TanStack Start (React 19, SSR, file-based routing)
- **Package manager**: npm
- **Styling**: Tailwind CSS v4 — `@import "tailwindcss"` in `src/styles.css` (not v3 `@tailwind` directives)
- **Components**: daisyUI 5 — class-based theme switching via `data-theme` attribute
- **Data**: TanStack Query + Supabase
- **Icons**: `lucide-react`
- **Animation**: `framer-motion`
- **Charts**: `recharts`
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

## Verification

- Run tests and builds only before a commit or push, not after every change.
- Before committing: `npm run test`, `npm run test:e2e`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- There is no git hook. `.github/workflows/deploy.yml` runs only the type check and unit tests, then deploys every push to `main`; lint and e2e run only when run by hand.
- The workflow needs the repository secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY`.
- Known lint errors: `public/sw.js` and `.agents/` files are not in the TypeScript project (parsing errors). Any other lint error is new.

## Wiki

If `.wiki/` exists (git ignores it), it explains how the app works and why, with lessons from past bugs. Start at `.wiki/_index.md` and read only the articles you need. Where it differs from the code or this guide, the wiki is out of date.

## Path aliases

Both `#/*` and `@/*` map to `./src/*`.

## Code conventions

- Keep route files to data and composition; put UI in `src/components/` and reusable state in `src/hooks/`
- **Prettier**: no semicolons, single quotes, trailing commas everywhere
- **ESLint**: `@tanstack/eslint-config` (strict TS, import sorting, etc.)
- **TypeScript**: strict mode, `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`
- **Module system**: ESM (`"type": "module"`)

## Project structure

```
e2e/                            # Playwright specs: auth, navigation, preferences
sql/                            # subscriptions.sql, internships.sql, then internships-priority.sql, leaderboard.sql, pockets.sql, pockets-money.sql, pocket-transfers.sql (run by hand in Supabase), test-setup.sql (tests only)
public/                         # Icons, manifest.json, sw.js (service worker), _headers
src/
  components/
    auth-provider.tsx           # AuthContext with useAuth() hook
    not-found.tsx               # 404 page
    navbar.tsx                  # Sticky top bar: logo, app switcher, reload (installed app only), settings modal
    reload-button.tsx           # Reload, hidden in a browser by the `standalone` variant in styles.css
    settings-modal.tsx          # Settings in a dialog
    settings-content.tsx        # Account, theme, font, picker mode, reduced motion
    settings/                   # One component per settings section
    calendar/
      holidays.ts               # Thai public holiday data + scopes
      month.ts                  # Month grid + per-month holidays
      calendar-view.tsx, month-grid.tsx, holiday-list.tsx, scope-styles.ts
      events.ts                 # CalendarEvent type + which events fall in a month
      events-section.tsx, event-list.tsx, event-form.tsx
      month-picker.tsx, legend.tsx, color-swatches.tsx, calendar-skeleton.tsx
      tags.ts                   # CalendarTag type + icons
      tag-chip.tsx, tag-editor.tsx, tag-manager.tsx
    tags/                       # Tag form, list, picker, icon (+ icons.ts)
    theme-selector.tsx          # Theme grid
    font-selector.tsx           # Font pair picker
    reduced-motion-provider.tsx # Reduce-motion preference
    modal.tsx                   # Compound <Modal> component
    error-alert.tsx             # Dismissible error message
    error-boundary.tsx
    coming-soon.tsx             # Shared ComingSoon placeholder
    logo-mark.tsx               # App logo, coloured by the theme
    animated-number.tsx
    widgets/                    # Home page widget grid (signed in); add new widgets to registry.ts. layout.ts (pure layout functions), home-tile.tsx, add-widget-dialog.tsx, widget-card.tsx, upcoming.ts
    expenses/
      types.ts                  # Expense/Tag types, categories, colors, date + currency helpers
      expense-form.tsx          # Quick-add form
      expense-item.tsx          # Transaction card + inline edit form
      expenses-chart.tsx        # Daily spending chart (desktop)
      filter-bar.tsx            # Category filter + search
      month-summary.tsx         # Month navigation + income/expense/total
      chart-data.ts, chart-legend.tsx
      donut-chart.tsx, category-breakdown.tsx
      sorting.ts, sort-menu.tsx  # Sort, filter and group helpers
      transaction-list.tsx, day-header.tsx
      transaction-summary.tsx, transaction-edit-form.tsx, total-tiles.tsx
      summary-dashboard.tsx     # Donut charts + category breakdown
      category-tile.tsx         # Icon square at the start of a row
      subscriptions/            # types.ts, schedule.ts (date rules for the form), subscription-form.tsx, subscription-list.tsx
      pockets/                  # types.ts (spending, status), pocket-picker.tsx, new-pocket-modal.tsx, pocket-edit-form.tsx, pocket-row.tsx, pockets-card.tsx, use-pocket-icon.ts, pocket-icon-fields.tsx, money-input.tsx, transfer-button.tsx (and its form), transfer-list.tsx, money-total.tsx
      category-picker-provider.tsx # Dropdown or modal category picking
      category-picker-modal.tsx
    shared/                     # Page, Card, SectionTitle, Segmented, EmptyState, MonthNav, DateRow, EditActions, date picker, category picker, confirm delete dialog, editable card
    app-colors/                 # apps.ts (the app list), palette.ts (cardStyle), app-color-button.tsx
    agents/                     # consent-card.tsx (approve an AI agent), return-address.ts
    app-switcher.tsx            # Name of the current app in the top bar, with a menu of all apps
    unit-converter/             # units.ts (kinds, factors, convert), format.ts, converter-view.tsx, amount-row.tsx, unit-picker.tsx (modal)
    vocabulary/                 # word-list.json (NGSL, generated), schedule.ts, review-queue.ts, hide-word.ts, words.ts, vocabulary-view.tsx, word-modal.tsx, review-session.tsx, review-card.tsx
      leaderboard/              # leaderboard-view.tsx, board.tsx, learner-panel.tsx (compare), nickname-form.tsx, leaderboard-card.tsx, ranking.ts (pure helpers)
    internships/                # types.ts, applications.ts (labels, filter, order), stage-line, application-form, application-row, undo-toast
    todos/                      # types, todo-form, todo-item, todo-section, placeholders
    __tests__/                  # Vitest tests (components, hooks/, pages/)
  mcp/                          # What AI agents use: auth.ts, client.ts, server.ts, tool.ts (shared helpers), tools/ (one file per app)
  hooks/
    use-app-colors.ts           # The user's app colors, from the cookie until loaded
    use-current-app.ts          # The app of the current page
    use-long-press.ts           # Press-and-hold handlers
    use-swipe.ts                # Horizontal swipe handlers
    use-click-outside.ts
    use-add-expense.ts          # Save a transaction (tracker page + widget)
    use-delete-confirmation.ts  # Confirm-before-delete state
    use-media-query.ts
    use-today.ts                # Today's date, moving on while the app stays open
    use-month-params.ts         # Month navigation + monthly filtering and totals
  lib/
    auth.ts                     # requireAuth(), redirectIfAuthenticated()
    head.ts                     # Root meta, scripts and links
    fetch-all.ts                # Read all rows of a query, page by page
    fetch-saved-words.ts        # Every marked word
    pending-approval.ts         # The agent request waiting during sign-in
    today-in-bangkok.ts         # Today's date in Thailand
    save-tagged.ts              # Save an expense or event with its tags
    unsplash.ts                 # Server functions for word pictures
    browser-color.ts            # Browser bar color of the themes that have their own
    fonts.ts                    # Font pair definitions
  queries/
    agents.ts                   # Approve, list and disconnect AI agents
    calendar-events.ts          # calendarEventsQueryOptions + save/delete hooks
    calendar-tags.ts            # calendarTagsQueryOptions + save/delete hooks
    expenses.ts                 # expensesQueryOptions + CRUD mutation hooks
    tags.ts                     # tagsQueryOptions + create/delete hooks
    subscriptions.ts            # subscriptionsQueryOptions + create/update/delete hooks
    pockets.ts                  # pocketsQueryOptions + create/update/delete hooks
    pocket-transfers.ts         # transfersQueryOptions + create/delete hooks
    internships.ts              # internshipsQueryOptions + create/update/delete hooks
    todos.ts                    # todosQueryOptions + CRUD mutation hooks
    exchange-rates.ts           # exchangeRatesQueryOptions (Frankfurter, not Supabase)
    vocabulary.ts               # wordListQueryOptions, savedWordsQueryOptions, useSaveWord
    leaderboard.ts              # leaderboardQueryOptions, learnerWordsQueryOptions + nickname hooks
    dictionary.ts               # FreeDictionaryAPI lookups (called from the browser)
    pictures.ts                 # Word pictures, through src/lib/unsplash.ts
    home-layout.ts              # homeLayoutQueryOptions + useSaveHomeLayout (the user's widget grid)
  routes/
    __root.tsx                  # Root layout: providers, Navbar, devtools, 404, head scripts
    index.tsx                   # Home page: 6 app cards
    settings.tsx                # Full-page settings
    mcp.ts                      # Where AI agents connect
    [.]well-known/              # Tells agents where to sign in
    oauth/consent.tsx           # Approve an AI agent (public; signs in first)
    internship-tracker.tsx      # Internship applications (requireAuth)
    todos.tsx                   # Todos CRUD (requireAuth)
    vocabulary-builder/
      index.tsx                 # Word list and search (requireAuth)
      review.tsx                # Flashcard review (requireAuth)
      leaderboard.tsx           # Leaderboard and comparing words (requireAuth)
    unit-converter.tsx          # Unit and currency converter (public)
    calendar.tsx                # Calendar with Thai public holidays (public)
    auth/
      login.tsx                 # Google sign-in page
      callback.tsx              # OAuth redirect handler
    expenses-tracker/
      index.tsx                 # Expenses tracker (requireAuth)
      summary.tsx               # Summary full page (requireAuth)
      tags.tsx                  # Manage tags (requireAuth)
      subscriptions.tsx         # Subscriptions (requireAuth)
      pockets.tsx               # Pockets and their limits (requireAuth)
  themes/                       # Catppuccin daisyUI plugins
  utils/
    supabase.ts                 # Browser Supabase client
    supabase-server.ts          # Server Supabase client
  router.tsx                    # Router factory: QueryClient, SSR query integration
  routeTree.gen.ts              # Auto-generated, do not edit
  styles.css                    # Tailwind v4 + daisyUI + custom styles
  test-setup.ts                 # Vitest global setup
```

## Authentication (Supabase, Google-only)

- **Provider**: `AuthProvider` in `src/components/auth-provider.tsx` wraps the app tree in `__root.tsx`. It imports the Supabase client lazily to keep it out of the initial bundle
- **Client**: `createBrowserClient` from `@supabase/ssr` in `src/utils/supabase.ts`
- **Server**: `createServerClient` from `@supabase/ssr` in `src/utils/supabase-server.ts` (reads/writes cookies via `getRequest()`/`setCookie()`)
- **Server function**: `getUser()` is internal to `src/lib/auth.ts`; routes use the guards below
- **Guard speed**: `requireAuth()` calls the server function only during SSR. On client navigation it reads the saved session (no network unless it needs a refresh), so row security is what protects the data
- **Route guard**: `requireAuth()` in `src/lib/auth.ts` — throws redirect to `/auth/login` if not authenticated
- **Signed-in redirect**: `redirectIfAuthenticated()` sends signed-in users from `/auth/login` to `/`
- **Opt-in protection**: Import `requireAuth` and call it in a route's `beforeLoad`; public by default
- **Auth state**: `useAuth()` hook exposes `user`, `isAuthenticated`, `isPending`, `signInWithGoogle()`, `signOut()`
- **Sign out**: On Supabase's `SIGNED_OUT` event (also expiry or another tab), clears the query cache and reruns the route guards, so private pages redirect to login. Offline, it signs out of this device only
- **Flow**: `/auth/login` → Google OAuth → `/auth/callback` exchanges code → sets cookies → redirects to `/`

## TanStack Query

- **Setup**: `QueryClient` in `src/router.tsx` with 5-min staleTime, `setupRouterSsrQueryIntegration` (auto-wraps with `QueryClientProvider`)
- **Devtools**: `ReactQueryDevtools` in `__root.tsx` (bottom-right panel)
- **Query factories**: `src/queries/expenses.ts` (`queryOptions` + `useCreateExpense`/`useUpdateExpense`/`useDeleteExpense`), `src/queries/todos.ts` (same pattern), `src/queries/tags.ts`
- **Keys**: `['todos']`, `['expenses']`, `['tags']`, `['subscriptions']`, `['pockets']`, `['internships']`, `['calendar-events']`, `['calendar-tags']`, `['vocabulary-words']`, `['pictures']`, `['connected-agents']`, `['leaderboard']` and `['home-layout']` — all mutations invalidate their query on success
- **Usage**: Use `useQuery`/custom mutation hooks anywhere in the component tree

## Styling & Theming

- **daisyUI 5**: All built-in themes can be used. Theme switching via `data-theme` attribute on `<html>`.
- **Catppuccin themes**: 4 variants defined as daisyUI plugins in `src/themes/`. Used via `data-theme="latte"`, `frappe`, `macchiato`, `mocha` (no `catppuccin-` prefix; the script in `__root.tsx` strips it from older saved values).
- **Own themes**: `punpun` and `punpun-dark`, in `src/styles.css`, follow the owner's site (p2sk8.github.io): solid navy `#163673` blocks with white text, pale navy surfaces, and `#2a58b3` buttons on dark. `navy-panel` makes a block solid navy in these themes only (app cards, app icons, the month's total, the review card). They also replace category (`--category-*`), holiday and money colors; coral is only for errors and Delete. Check them whenever a fixed color is added. `punpun:` is a Tailwind variant
- **P2SK8 Cobalt**: `p2sk8-cobalt`, a dark theme in `src/styles.css`, matches the owner's Mac apps. `primary` (`#9bb2ff`) is for text and icons; the bright cobalt `--color-fill` (`#3d63ff`) goes only behind white text, as it is too dark to read on navy. It has its own category colors and a faint grid on `body`. `src/lib/browser-color.ts` gives it its own browser bar color
- **App color**: the color a user picks for an app is only for its home card and its icon in the top bar. Everything inside an app uses the theme's own `primary`
- **Surfaces**: build pages from `Page`, `Card` (or the `CARD` and `LIST_CARD` classes) and `SectionTitle` in `src/components/shared/`. Cards are flat: `bg-base-100` on a `base-100` page, a soft `base-200` border and a light shadow. No glass look, bright borders or grey page behind them. Cards are `rounded-2xl`, controls `rounded-xl`
- **Lists**: one card with divided rows. Tapping a row edits it, and Delete is in the edit form (`EditActions`), not on the row
- **Meaning colors**: `text-income` and `text-spend` for money, `text-danger` for errors and Delete, `holiday` for public holidays (and `tint-*` of each), not `success` and `error`
- **Theme persistence**: Theme name stored in `localStorage` key `'theme'`. An inline script in `__root.tsx` reads it before React hydrates to prevent flash.
- **Settings**: The navbar gear opens a modal; `/settings` shows the same `SettingsContent` as a full page.
- **App names**: English (default) or Thai, chosen in settings and kept in the `name-language` cookie. Both lists are in `src/components/app-names/names.ts`; show names with `useAppNames()`, never as fixed text
- **App icon**: Original, Theme or Custom, chosen in settings for this device (`localStorage` keys `app-icon`, `app-icon-custom`, `app-icon-colors`). `src/lib/app-icon.ts` puts a manifest link with the colors in its address before the usual one, also from the script in the head; `/app-icon/<colors>/` serves that manifest and its PNGs. The server only swaps the palette of drawings made by `scripts/build-app-icon.mjs`; run it after changing `app-icon/shapes.json`, which the logo uses too. Installed apps do not change at once: Chrome on Android offers the new icon later, iPhones need the app added again
- **Fonts**: Pair stored in `localStorage` key `'font-pair'` and applied as `data-font-pair`; loaded from Google Fonts.
- **Reduced motion**: Stored in `localStorage` key `'reducedMotion'`, applied as `data-reduced-motion`.
- **Category picker mode**: Dropdown or modal, stored in `localStorage` key `'categoryPickerMode'`.
- **DayPicker styling**: Accent colors mapped to daisyUI CSS vars via `--rdp-accent-color` and `--rdp-background-color`.
- **Light and dark**: every color must read well on both light and dark themes (all daisyUI and Catppuccin themes, not just one). Prefer daisyUI theme tokens (`base-*`, `primary`, `text-base-content`); for fixed hues use `text-[light-dark(var(--color-X-600),var(--color-X-400))]` with solid tints (`tint-X/5` to `tint-X/25` and `tint-border-X/N` from `styles.css`, not see-through `bg-X/N`, which some Android browsers paint in bands), never a bare `-500` text or a `dark:` variant (it follows the phone's system mode, not the app theme). Check contrast in at least one light and one dark theme before shipping
- **Utilities**: `@tailwindcss/typography` (`.prose`), subtle SVG noise overlay in `styles.css`.

## Expenses tracker

- **Route**: `/expenses-tracker` (requireAuth) — full-page single-page app within route
- **Features**: Month navigation (prev/next), add/edit/delete transactions, filter by category, search by description, sort (newest/oldest/highest/lowest), summary sidebar with donut charts
- **Data**: Each expense has: id, description, amount, category, date, type (income/expense), any number of tags (`expense_tags`)
- **Dates**: `date` is `YYYY-MM-DD`; parse it with `parseLocalDate()`, not `new Date()`, which shifts days across timezones
- **Loading**: `expensesQueryOptions` reads page by page, as Supabase caps the rows of one response
- **Server dates**: never call `new Date()` at module level; Cloudflare Workers return 1970 there
- **Tags**: Managed at `/expenses-tracker/tags`. Universal tags (`user_id` null) are read-only in the app and edited in Supabase; a tag has a provided icon or an image link
- **Currency**: Thai Baht (฿) — `formatCurrency()` in `src/components/expenses/types.ts` rounds to whole baht, for totals; `formatAmount()` shows the satang of one transaction
- **Categories**: Income (Salary, Freelance, Investment, Gift, Refund) + Expense (Food, Transport, Utilities, Entertainment, Shopping, Health, Necessities, Education, Other) — each with a distinct color + Lucide icon
- **DayPicker**: Used in add/edit forms; styled per daisyUI theme via CSS custom properties
- **Charts**: import them from `lazy-charts.tsx`, never directly: `recharts` is about 125 KB compressed and would make opening the page wait for it
- **Summary dashboard**: Full-page route at `/expenses-tracker/summary` with pie/donut charts + category breakdown

## Subscriptions

- **Route**: `/expenses-tracker/subscriptions` (requireAuth), linked from the tracker. Until `sql/subscriptions.sql` has been run in Supabase it says that it is not set up, and nothing else changes
- **The database adds the expenses**, not the app, so it works while the app is closed: pg_cron runs `subscriptions_internal.add_all_due()` at 17:05 UTC, which is 00:05 in Thailand. Triggers do the same for one subscription when it is saved, so a payment due today shows at once
- **Never twice**: `subscription_payments` has one row for each subscription and date, added together with the expense. It stays when the expense is deleted, so a deleted one does not come back
- **`next_date`** is worked out only by the database; users have no right to write it. After resuming, or a new schedule or end date, it goes on from today. Before any change, dates the job missed are added with the old values
- **Date rule**: `payment_on_or_after` in the SQL counts from the first date and `pay_day` (31 stays 31 after February). `schedule.ts` has the same rule for the form; change both, and a test compares them
- **Past first date**: the form asks, and `add_past` is false by default
- **Repeat mark**: `expenses.from_subscription`, on the expense itself, so deleting a subscription changes no expense
- **Tags** are an array, `tag_ids`, so that a subscription is saved in one step; deleted tags, and tags of others, are left out when an expense is added
- **Agents** may read subscriptions but not add, change or delete them
- **Changing the SQL**: `subscriptions.sql` runs once. Put later changes in a new file. `database.test.ts` runs the real file in PGlite (Postgres inside the test), without pg_cron

## Pockets

- **Route**: `/expenses-tracker/pockets` (requireAuth), linked from the tracker. `sql/pockets.sql` must run before this code is deployed; without it, pockets are hidden
- **What**: a pocket has a name, an icon and an optional monthly limit. An expense is in at most one (`expenses.pocket_id`); income is never in one
- **Limit**: for a calendar month, by the date of each expense. Going over is allowed on purpose and only shown in red: the money is already spent when it is entered
- **Money**: `balance` is what the user said is in the pocket, and `moneyIn` takes off its expenses added (`created_at`, not `date`) since `balance_set_at`. A trigger sets that time whenever `balance` is saved, so send it only when it was changed. Both new columns come from `sql/pockets-money.sql`, which must run before this code is deployed
- **Transfers**: `pocket_transfers` (`sql/pocket-transfers.sql`, run before this code is deployed) is apart from `expenses`, so a transfer is never spending or income. `pocketsQueryOptions` reads them too and puts the sum since `balance_set_at` in `moved`, which `moneyIn` adds. Only pockets with an amount set can take part. A transfer is deleted, not edited
- **Picture icon**: `logo_url`, as for tags; the chosen icon stays as the fallback
- **Ownership**: the foreign key includes `user_id`, so an expense cannot be in someone else's pocket. Deleting a pocket keeps its expenses
- **Agents** may read pockets and transfers but not add, change or delete them

## Internship tracker

- **Route**: `/internship-tracker` (requireAuth). Until `sql/internships.sql` has been run in Supabase it says that it is not set up, and nothing else changes
- **Data**: `internship_applications`, one row for each application, in one of two sections (`cedt`, or `self` for one applied to directly) and at one of five stages (`STAGES` in `types.ts`; the SQL has the same values)
- **Moving**: the stage can be changed on the row, with an Undo. Moving to Applied fills in the date sent if it was empty
- **Priority**: 0 to 3 stars (`MAX_PRIORITY`; column added by `sql/internships-priority.sql`, which must run before this code is deployed), set on the row or in the form. Tapping the last star that is on clears them
- **Order**: nearest due date first, no date after them, closed last; more stars first among those with the same date or none. "Today" is the date in Thailand
- **Links** must start with `http://` or `https://`, checked in the form, the row and the database
- **Private**: the repository is public, so never commit anyone's real applications, also not in tests

## Home widget grid

- **What**: the signed-in home page is a phone-home-screen style grid of widgets from the apps: Quick add, Todos, This month, Today and Upcoming. Widgets live in `src/components/widgets/`; register new ones in `registry.ts`. Each widget gets a `columns` prop (1 or 2) and draws itself inside `WidgetCard`
- **Columns**: the grid is always 2 columns (phone and desktop; the page is `md:max-w-2xl`). A widget takes 1 column (half width) or 2 (full width) and is as tall as its content, so there are no gaps; widgets side by side stretch to the taller one. A widget draws a compact version in 1 column and a fuller one in 2
- **Layout**: a flat ordered list `[{id, columns}]` (`columns` 1 or 2) saved per user in Supabase `home_layouts` (`user_id` primary key; `widgets` jsonb; `columns` is unused; row security on `user_id`). Widgets not in the list are hidden. `cleanLayout` drops unknown ids and converts older saved shapes (`{id, size}`, rows of `{id, span}`, or `{id, wide}`). With no row, `DEFAULT_LAYOUT` shows, and the first change inserts the row. Layout changes are pure functions in `layout.ts`
- **Editing**: long-press a widget (`useLongPress`) or tap Edit. Tiles jiggle (`.jiggle`), are dragged to reorder (`@dnd-kit`: mouse after 6px, touch after a 150ms hold so scrolling still works, keyboard), have a remove button and 1/2 column buttons; Add widget opens `AddWidgetDialog`. Widget content is not clickable while editing
- **App colors**: saved in Supabase `app_colors`; `src/lib/home-cookies.ts` keeps a copy in a cookie so the server renders them at once. Cleared when signed out
- **First load**: the layout is copied to a cookie too, with each widget's height on that device (`saved-layout.ts`), so the server sends an empty grid of the right shape (`WidgetsPlaceholder`)
- **Saving**: `useSaveHomeLayout` updates the cache at once and runs one save at a time, refetching only after the last

## Calendar

- **Route**: `/calendar` (public) — month view plus the month's holidays in English and Thai
- **Events**: signed-in users add, edit and delete their own (title, date, optional end date up to a year later, optional times, color, note, repeats yearly), stored in the Supabase `calendar_events` table with per-user row security
- **Event tags**: each has a name, icon and color (`calendar_tags`, linked by `calendar_event_tags`); separate from the expense tags
- **Data**: `src/components/calendar/holidays.ts`, covering 2026 and 2027; its header lists the sources. Years without data show a notice
- **Navigation**: arrows, swipe on the grid, or tap the month title to pick a month and year
- **Scope**: each holiday is `all` (government and banks), `government`, `banks` (banks and private, not government) or `bangkok`
- **Updating**: verify dates against the Bank of Thailand notification and the Cabinet list, never from memory. The 2027 government list was not announced as of 2026-12-16: add its days and update `YEAR_NOTES` when it is

## Unit converter

- **Route**: `/unit-converter` (public). Typing in either box works out the other; only the typed side is kept as state, so rounding never feeds back
- **Units**: add them to `UNIT_KINDS` in `units.ts` as a `factor` (and `offset`) to the kind's base unit
- **Currency**: daily rates from Frankfurter v2 (free, no key), fetched in the browser only when Currency is opened and kept for 6 hours. Add currencies in `src/queries/exchange-rates.ts`. Tests must not call the live service

## Vocabulary Builder

- **Routes**: `/vocabulary-builder` (list, search) and `/vocabulary-builder/review` (flashcards), both requireAuth
- **Word list**: New General Service List 1.2 (CC BY-SA 4.0, keep the credit), 2,809 words by frequency with a short meaning. `word-list.json` is built by `scripts/build-word-list.mjs`; do not edit it by hand. Always load it through `wordListQueryOptions`, never a static import
- **Other lists**: nine more of the same project (`word-lists.ts`), chosen in Explore and kept in `localStorage` key `vocabulary-list`. `other-lists.json` is built by `scripts/build-other-lists.mjs`, loaded only when needed through `otherListsQueryOptions`. `scripts/extra-meanings.txt` has the meanings we wrote, where the files have none; the build stops if a word has no meaning. They have no picture scenes: the word itself is searched for
- **Learn later**: status `later`, for words to learn but not now. Reviews and practice leave them out unless "Include Learn later" on the review card is on (`localStorage` key `vocabulary-include-later`, passed to the review page as `?later=true`). The Later button is on rows of Learning and Later words, and in the word view
- **Tabs**: Learning (opens first), Later, Explore (unmarked words, in groups by rank that do not overlap) and Known. Entering Explore opens a list and group with words left to sort: the last one chosen, or else the first unfinished one. Finished lists and groups are green with a check
- **Saved words**: only marked words have a row in `vocabulary_words`. Changing or taking off a mark needs a second tap within 3 seconds (`mark-buttons.tsx`). Taking a mark off sets `unmarked`, which keeps the review history. `useSaveWord` upserts the whole row and undoes the change on screen if that fails
- **Schedule**: `schedule.ts`, in the style of SM-2. A new card waits 1 minute, 1, 3 or 7 days; waits in days are due from the start of that local day. `reviewQueue` gives due cards, then new ones by frequency, then "Again" cards up to 20 minutes early
- **Review extras**: a speaker button uses the browser's `speechSynthesis` (hidden where it is missing). "Type the word" (`localStorage` key `vocabulary-typing`) checks with `checkAnswer` and highlights a suggested rating. `?mode=practice` goes through every Learning word in a random order and saves nothing
- **Wrong meanings in the sources**: fix them in `FIXES` in `build-word-list.mjs` or in `extra-meanings.txt`, which wins over the files, and rebuild
- **Thai**: `scripts/thai-meanings.txt` has a Thai meaning, written for this app, for every list word; `scripts/build-thai.mjs` builds `thai-meanings.json`, loaded through `thaiMeaningsQueryOptions`. A user's own wording is saved in `vocabulary_words.thai` and wins
- **Known by review**: an answer that sets the next wait to `KNOWN_DAYS` (21) or more moves the word to Known, keeping its history. `progressOf` (wait / 21) draws the progress bars on learning words and cards. Practice never moves a word
- **Notes**: `vocabulary_words.note`, up to 1,000 characters, edited in the word view (`word-note.tsx`) and shown on the card back. A note on an unmarked word saves a row with status `unmarked`
- **Explore in batches**: by default Explore shows a batch of unsorted words, 5 or any size from 1 to 25 (`localStorage` key `vocabulary-batch-size`; `explore-batch.tsx`); tapped ones go to Learning, the rest to Known, with one Undo. The book button on a row opens the word's meaning card. A batch is saved in one request (`useSaveWord` takes one word or several). "Whole list" shows the old rows; the choice is in `localStorage` key `vocabulary-explore-view`
- **Card front**: picture and meaning, with the word blanked out of its own meaning (`hideWord`)
- **Picture searches**: a word alone finds the wrong photo ("last" gives the Last Supper), so `scripts/picture-searches.txt` has a scene for each listed word, or marks it as having no fitting picture. Edit it there and run `build-word-list.mjs` again
- **Pictures**: Unsplash, through server functions, as `UNSPLASH_ACCESS_KEY` is secret (a Cloudflare secret; `.env` locally; never with a `VITE_` prefix). Without it there are no pictures. 50 requests an hour, so the links found are saved in `word_pictures` the first time anyone searches for a scene, and read from there afterwards. That table is shared: signed-in users can read and add but not change rows, and a check accepts only Unsplash and Wikimedia addresses. After changing a scene, its new wording is searched for once. Unsplash requires its own image addresses, the photographer credit and `reportPicture` when a picture is saved
- **Cartoons**: the words in `src/components/vocabulary/cartoons/` show a cartoon first, then the two pictures below; a picture the user links to themself goes before it. `scripts/draw-cartoons.mjs` draws them all in one style, with the cat of the logo; add a word's scene to a file in `scripts/cartoons/` (props are in `art.mjs`, shared moods, clothes and bigger props in `parts.mjs`) and its description to `cartoons.ts`, and look at the result. Lists mark these words with a small cat (`cartoon-mark.tsx`). The drawings never give the word away, and are not saved with a word
- **Two pictures**: each word shows its main picture (saved, or the first from Unsplash) and one from Wikimedia Commons, to swipe between (`word-pictures.tsx`). Commons is searched from the browser (`queries/wikimedia.ts`): no key, 200 requests a minute for each person, credit the author and license. Its links go in `word_pictures` with `source` `wikimedia`. Search Commons files, not Wikipedia articles, whose pictures seldom fit
- **Own pictures**: the picture box also takes a pasted `https` link, saved once the browser has loaded it as a picture. Only the link is saved, without an `unsplash` credit, and a link that stops working is hidden
- **Dictionary**: freedictionaryapi.com, free, 1,000 requests an hour; credit Wiktionary. Tests must not call live services

## Vocabulary leaderboard

- **Route**: `/vocabulary-builder/leaderboard` (requireAuth), with `?learner=<id>` for the person compared with. Until `sql/leaderboard.sql` has been run in Supabase the card on the words page is hidden, and the page says that it is not set up
- **Who is on it**: only people who chose a nickname (`leaderboard_profiles`), on a form that says what others will see. Leaving deletes the row. Someone without marked words is shown only to themself
- **Rank**: Known words, however they were marked; as many words share a place. No reset
- **Privacy**: row security on `vocabulary_words` is unchanged. Two `security definer` functions, `vocabulary_leaderboard()` and `learner_words(id)`, are the only way to other people's words: words and their lists, never notes, own Thai meanings, saved meanings, pictures, emails or user ids. Only people on the leaderboard can call them with a result, and agents cannot. `id` is a random one, not the user id. Keep it so when adding a column
- **Live**: an open page asks again every 10 seconds (`LIVE_MS`)
- **Compare**: worked out in the browser (`compareKnown`) from Known words only. Meanings come from the app's own lists

## AI agents (MCP)

- **What**: Claude, or any agent that supports remote MCP servers with OAuth, connects to `/mcp` and reads, adds and changes the user's data through the tools in `src/mcp/tools/`. Built with the official `@modelcontextprotocol/server`, stateless: a new server and Supabase client for every request, never shared between users
- **Sign-in**: Supabase Auth's OAuth 2.1 server. A request without a token gets a 401 that points to `/.well-known/oauth-protected-resource/mcp`, which names Supabase. Supabase sends the user to `/oauth/consent` to allow or deny. Set in the Supabase dashboard: OAuth server on, authorization path `/oauth/consent`, dynamic client registration on, Site URL the live address
- **No deleting**: tokens of agents have a `client_id` claim. Restrictive policies named "Agents cannot …" refuse deletes with one, and any change to tags, home layouts, app colors and word pictures. Give a new table the same policies, and no tool may delete
- **`/mcp` accepts only tokens with a `client_id`**, as the app's own sessions may delete, and asks Supabase about each token, so that a disconnected agent stops at once
- **Tools**: wrap the work in `answer()`, and throw `ToolError` for what the agent can fix; it sees no other error text. Check everything before saving, as an agent cannot undo. "Today" is `context.today`, in Thailand: the server runs on UTC. Mark each tool `READS`, `ADDS` or `CHANGES`. Never return `user_id`
- **Consent page**: an agent can register under any name, so the page shows the return address and warns about unknown ones

## Testing

- **Unit tests**: Vitest with `jsdom`, `@testing-library/react`, `jest-dom`, `user-event`
- **Setup file**: `src/test-setup.ts` (jest-dom matchers, cleanup)
- **Config**: `vite.config.ts` disables the Cloudflare and TanStack Start plugins during `VITEST`; pattern `src/**/*.test.{ts,tsx}`
- **Page tests**: `src/components/__tests__/pages/` renders the todos and expenses routes against an in-memory Supabase (`fake-supabase.ts`); extend it when queries use new builder methods
- **E2E tests**: Playwright, Chromium only, `e2e/`, auto-starts the dev server. Run `npx playwright install` after upgrading Playwright
- **E2E scope**: Signed-out behavior only (redirects, OAuth start and error, navigation, saved preferences). Signed-in features belong in page tests
- **Hydration**: In e2e, wait with `gotoHydrated()` from `e2e/helpers.ts` before clicking client-side controls

## Architecture notes

- PWA: `public/sw.js` is registered in production only; it caches hashed assets, fonts and icons, never pages or API calls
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
