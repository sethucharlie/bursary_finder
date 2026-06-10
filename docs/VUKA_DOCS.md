# Vuka — Technical Documentation
> Last updated: 2026-06-06

## Project overview

Vuka ("wake up / rise" in Xhosa) is a South African opportunity-discovery platform with the tagline "Find your opportunity." It aggregates bursaries, internships, vacation work, and graduate programmes into a single feed, then uses AI (Claude API) to match listings to a user's academic profile. Stack: Next.js 16 / React 19 / TypeScript, Tailwind CSS, Supabase (Postgres + Auth + Storage), Framer Motion for transitions, Lucide React for icons. Design philosophy: warm neutrals, high information density, no decorative chrome — the listing is the product. Ships light and dark modes via a `data-theme` attribute toggle so users can override system preference manually.

---

## Design system

### Source files
- Tokens: [styles/tokens.css](../styles/tokens.css)
- Global utilities and typography classes: [app/globals.css](../app/globals.css)
- Tailwind config: [tailwind.config.js](../tailwind.config.js)

### Dark mode mechanism
Dark mode uses Tailwind's `selector` strategy with `[data-theme="dark"]` set on `<html>`. This means the theme is controlled by JavaScript (toggling the attribute), not by the OS `prefers-color-scheme` media query. This was chosen so users can override their system setting inside the app.

```js
// tailwind.config.js
darkMode: ['selector', '[data-theme="dark"]'],
```

### Color tokens

All colors are CSS custom properties defined in `styles/tokens.css` and referenced throughout via `var(--vk-*)`.

#### Brand
| Token | Value | Use |
|---|---|---|
| `--vk-green` | `#1D9E75` | Sole brand accent — CTAs, match scores, active states |
| `--vk-green-dark` | `#0F6E56` | Hover state for green elements |
| `--vk-green-light` | `#E2F5EE` | Tinted backgrounds (badges, highlights) |
| `--vk-green-mid` | `#A8DFC9` | Mid-tone for borders on green surfaces |
| `--vk-green-bright` | `#20A87A` | Alternative accent when full saturation is needed |
| `--vk-green-deep` | `#073D2F` | Dark overlays, extreme contrast on green |

#### Semantic
| Token | Value | Use |
|---|---|---|
| `--vk-amber` | `#BA7517` | Warnings, deadlines approaching |
| `--vk-red` | `#B83030` | Errors, destructive actions |
| `--vk-red-light` | `#E05555` | Soft error states |

#### Surface (light mode → dark mode)
| Token | Light | Dark |
|---|---|---|
| `--vk-bg` | `#FAFAF8` | `#111110` |
| `--vk-surface` | `#FFFFFF` | `#1C1C19` |
| `--vk-surface-alt` | `#F0EFE9` | `#2C2C28` |
| `--vk-border` | `#E5E4DE` | `#2C2C28` |
| `--vk-text-primary` | `#1A1A17` | `#F0EFE9` |
| `--vk-text-secondary` | `#6B6A66` | `#6B6A66` |
| `--vk-text-tertiary` | `#A8A8A3` | `#5A5A58` |

### Radius
| Token | Value | Use |
|---|---|---|
| `--vk-radius-card` | `8px` | Listing cards, modal panels |
| `--vk-radius-ui` | `2px` | Buttons, inputs, chips — keeps UI sharp |

### Typography
Font family: `--vk-font: var(--font-geist), system-ui, sans-serif`

Utility classes (defined in `app/globals.css`):

| Class | Size | Weight | Notes |
|---|---|---|---|
| `.vk-page-title` | 22px | 500 | `letter-spacing: -0.5px` |
| `.vk-card-title` | 14px | 500 | `letter-spacing: -0.2px` |
| `.vk-meta` | 12px | — | Secondary text color |
| `.vk-label` | 10px | — | Uppercase, `letter-spacing: 0.8px`, tertiary color |
| `.vk-match` | 13px | 500 | Green — high match score |
| `.vk-match-mid` | 13px | 500 | Secondary color — mid match score |
| `.vk-match-low` | 13px | 500 | Tertiary color — low match score |

### Buttons
Two base classes. Both use `--vk-radius-ui` (2px) for a sharp look.

```html
<!-- Default ghost button -->
<button class="vk-btn">Save</button>

<!-- Primary filled button -->
<button class="vk-btn vk-btn-primary">Apply</button>
```

---

## Navigation

Config file: [config/nav.ts](../config/nav.ts)

Two exported arrays. Render the primary nav in the sidebar/bottom bar; render utility nav in a header or overflow menu.

```ts
import { PRIMARY_NAV, UTILITY_NAV } from '@/config/nav'

PRIMARY_NAV  // Feed (/), Tracker (/tracker), Profile (/profile)
UTILITY_NAV  // Notifications (/notifications), Settings (/settings)
```

Each entry: `{ label: string, href: string, icon: LucideIcon }`

---

## Database

### Setup files
- Browser client: [lib/supabase.ts](../lib/supabase.ts)
- Server / service-role client: [lib/supabase-server.ts](../lib/supabase-server.ts)
- TypeScript types: [types/database.ts](../types/database.ts)

### Environment variables
```
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Safe to expose — anon key
SUPABASE_SERVICE_ROLE_KEY=       # Never expose client-side — scraper writes only
```

### Tables

#### `listings`
Scraper output. One row per opportunity URL (deduplicated by `url_hash`).

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `title` | text | |
| `organisation` | text | |
| `location` | text \| null | |
| `type` | `'job' \| 'bursary'` | |
| `field_of_study` | text \| null | |
| `closing_date` | text \| null | |
| `source` | text | Scraper source identifier |
| `application_url` | text | |
| `url_hash` | text | SHA of `application_url` — unique constraint for dedup |
| `raw_data` | JSONB \| null | Platform-specific fields; future auto-apply form selectors |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

RLS: public read, only service role can write.

#### `profiles`
One row per authenticated user.

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | FK → `auth.users.id` |
| `name` | text \| null | |
| `email` | text \| null | |
| `qualification_level` | enum \| null | `matric \| diploma \| degree \| honours \| masters` |
| `field_of_study` | text \| null | |
| `skills` | text[] \| null | Array of skill strings |
| `location_preference` | text \| null | |
| `opportunity_type` | `'jobs' \| 'bursaries' \| 'both'` | Drives feed filtering |
| `cv_url` | text \| null | Supabase Storage URL |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

RLS: private to owning user.

#### `user_listings`
Join table — tracks a user's relationship with a listing (saved, applied, etc.) and stores the AI match score.

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `user_id` | uuid | FK → `auth.users.id` |
| `listing_id` | uuid | FK → `listings.id` |
| `match_score` | numeric \| null | 0–100, computed by Claude matching engine |
| `status` | `TrackerStatus` | `saved \| applied \| interview \| offer` |
| `saved_at` | timestamptz | |
| `updated_at` | timestamptz | |

RLS: private to owning user.

### Query patterns

Browser client (read-only, user-scoped):
```ts
import { supabase } from '@/lib/supabase'

const { data } = await supabase
  .from('listings')
  .select('*')
  .eq('type', 'bursary')
  .order('created_at', { ascending: false })
```

Server client for scraper writes (uses service role key — never call from browser):
```ts
import { createServerClient } from '@/lib/supabase-server'

const server = createServerClient()
await server.from('listings').upsert({ ...listing, url_hash }, { onConflict: 'url_hash' })
```

### TypeScript types

Imported from `types/database.ts`:
- `Listing` — maps to `listings` table
- `Profile` — maps to `profiles` table
- `UserListing` — maps to `user_listings` table
- `UserListingWithDetails` — `UserListing` with nested `listing: Listing` (for tracker queries)

Note: `lib/types.ts` also exists with an older `Opportunity` interface (pre-Supabase). Use `types/database.ts` for all new code.

---

## Components

_No components formally documented yet. Will be populated as components are built._

---

## Pages

### `/` — Feed (`app/page.tsx`)
Main listing feed. Firebase calls have been removed; Supabase queries are stubbed with `// TODO:` markers pending Session 1 data-layer rewrite.

### `/opportunity/[id]` — Detail (`app/opportunity/[id]/page.tsx`)
Single listing detail view. Same status as Feed — Firebase removed, Supabase TODO markers in place.

### `/layout.tsx` — Root layout (`app/layout.tsx`)
Geist font loaded via `next/font`. Body renders with `--vk-bg` background and `--vk-font` family from globals.

---

## Sessions log

### Session 0 — 2026-06-06 — Firebase → Supabase scaffold

**Files deleted:**
- `lib/firebase.ts`
- `upload.mjs`

**Files modified:**
- `app/page.tsx` — Firebase imports removed, getDocs calls commented out with `// TODO:`
- `app/opportunity/[id]/page.tsx` — same treatment
- `components/OnboardingModal.tsx` — addDoc call commented out

**Files created:**
- `lib/supabase.ts` — browser Supabase client
- `lib/supabase-server.ts` — server/service-role client
- `types/database.ts` — TypeScript types for all three tables
- `.env.local` — placeholder env vars (user must fill in manually)

**Package changes:**
- Removed: `firebase`
- Added: `@supabase/supabase-js ^2.107.0`

### Session 1 — 2026-06-06 — Design system

**Files created / modified:**
- `styles/tokens.css` — all CSS custom properties (brand palette, surfaces, radius, font)
- `app/globals.css` — imports tokens.css; defines typography classes and button utilities
- `tailwind.config.js` — dark mode set to `selector` strategy with `[data-theme="dark"]`
- `config/nav.ts` — PRIMARY_NAV and UTILITY_NAV exported arrays

---

## Decisions log

1. **Supabase over Firebase** — listings are relational; the matching engine needs join queries and SQL filtering. Firebase's document model would require client-side joins.

2. **`raw_data` JSONB on `listings`** — stores platform-specific scraper output and future auto-apply form selectors without requiring schema changes per new source.

3. **RLS enabled on all tables** — `listings` public read, `profiles` and `user_listings` private to the owning user. Ensures user data is never accidentally exposed by a bad query.

4. **Service role key for scraper writes** — the anon key cannot write to `listings` by design. Scraper runs server-side only and uses the service role key via `lib/supabase-server.ts`.

5. **`data-theme` attribute for dark mode over CSS media query** — allows manual user toggle independent of system preference. Tailwind's `selector` strategy reads the attribute so all `dark:` utility classes work automatically.

6. **`--vk-radius-ui: 2px` for interactive elements** — keeps buttons and inputs visually sharp/structured to contrast with the rounder card radius. Distinguishes actionable UI from content containers.

7. **Single accent color (`--vk-green`)** — all other UI uses warm neutrals. One accent forces visual hierarchy; green was chosen for its association with growth and opportunity in a South African context.

8. **`lib/types.ts` left in place but superseded** — the old `Opportunity` interface in `lib/types.ts` was not deleted to avoid breaking existing imports during migration. All new code should import from `types/database.ts`.

---

## Known issues / open questions

- `app/page.tsx` and `app/opportunity/[id]/page.tsx` have `// TODO:` stubs where Firebase reads were removed. These need Supabase query replacements.
- `components/OnboardingModal.tsx` has a stubbed `addDoc` call — needs Supabase `profiles` upsert.
- Auth flow not yet built. Supabase Auth integration is planned but not started.
- Python scraper integration is planned; `url_hash` dedup and service role upsert pattern are ready but the scraper itself is not in this repo.
- `lib/mock-data.ts` exists — unclear whether it is still used or safe to remove. Audit before the data-layer rewrite.
- No Supabase SQL migration files in repo. Schema exists only in the hosted Supabase project. A `supabase/migrations/` directory should be added for reproducibility.
