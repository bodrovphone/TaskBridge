# TaskBridge (Trudify) — Summer 2027 Signal Revival Design

> **Boil:** **1 ○ · 2 ○** — not started

**Date:** 2026-12-27
**Status:** Design agreed, ready for review / implementation

---

## 1. Goal & Non-Goals

### Goal
Turn Trudify's existing organic SEO and AI-search momentum (`345` monthly visitors, `11.5%` BG visitor-to-signup rate, `55%` of Google clicks coming from a single BG pricing guide) into a clean, measurable **60–90 day demand test** ahead of Summer 2027:
1. Stop burning new professionals on stale or cancelled tasks (`78%` of historical applications/phone reveals hit tasks `>30` days old, and `findFeaturedTasks()` currently includes `cancelled` tasks).
2. Stop professionals from posting `"Търся работа"` / `"Предлагаме услуги"` inside `/create-task` by routing them to their public Specialist Profile (`/profile/professional` -> `/professionals/[slug]`).
3. Fix Google Search Console `Soft 404` and `Alternate page with proper canonical tag` leaks.
4. Fix homeowner CTAs on existing blog articles (which currently send homeowners to `/browse-tasks`) and publish **10 high-intent BG 2027 pricing guides** aligned with live pro supply in Sofia, Varna, Burgas, and Plovdiv.

### Non-Goals
- No database schema migrations or new Vercel cron jobs (Hobby plan has a strict 2-cron limit).
- No Google AdSense banner ads (at `~2.8K` pageviews/month, AdSense yields `<€10/month` and leaks homeowners to competitor ads).
- No combined classifieds table mixing pro service ads into `/browse-tasks` (use existing `/professionals` directory instead).
- No iOS or Android native app work until the Summer 2027 web threshold is met.

---

## 2. Baseline Metrics (Dec 2026) & Summer 2027 Go / Shut-Down Gate

| Metric | Baseline (Dec 2026) | Summer 2027 Keep Threshold (Apr–May 2027) | Shut-Down Signal |
|---|---:|---:|---|
| Monthly BG visitors (Vercel) | `262` (`345` total) | `>= 1,500` BG visitors/mo | Traffic grows, tasks stay `< 10/mo` |
| Monthly `/create-task` visitors | `21` | `>= 150` visitors/mo | `< 50` visitors/mo |
| Genuine homeowner tasks/mo | `2–3` | `>= 25` tasks/mo | `< 10` tasks/mo |
| Tasks getting response `< 48h` | `< 10%` | `>= 50%` of new tasks | `< 20%` |
| Applications on `>21d` stale tasks | `78%` (`>30d`) | `0%` (blocked by archive rule) | — |

---

## 3. Component Design

### A. 21-Day Computed Task Archive & Dual Conversion Card (Zero DB Migration)

Define a shared helper `isTaskExpiredForApplications(task)` in `src/lib/utils/task-permissions.ts`:
- Constants: `TASK_ACTIVE_WINDOW_DAYS = 21`.
- A task accepts applications and contact reveals **only** when `task.status === 'open'` **and** `Date.now() - Date.parse(task.created_at) <= 21 * 86_400_000`.
- `isTaskArchivedByAge(task)` returns `true` when `task.status === 'open'` and age `> 21` days.

**Enforcement points:**
1. **API — `POST /api/tasks/[id]/reveal-contact` (`src/app/api/tasks/[id]/reveal-contact/route.ts`):**
   - Currently does **not** check `task.status` or `created_at` (allowing phone reveals on `cancelled` tasks).
   - Reject with `410 Gone` (`code: 'TASK_ARCHIVED'`) if `task.status !== 'open'` or `isTaskArchivedByAge(task)` is true.
2. **API — `POST /api/applications` (`src/app/api/applications/route.ts`):**
   - Select `created_at` alongside `status`; reject with `410 Gone` if `isTaskArchivedByAge(task)` is true.
3. **Task Detail UI (`src/app/[lang]/tasks/[id]/components/task-actions.tsx` & `task-detail-content.tsx`):**
   - Keep the page `200 OK` and indexable for Google SEO.
   - When a task is `cancelled`, `completed`, or `isTaskArchivedByAge(task)`:
     - Hide "Apply" and "Show contact" buttons for non-owners.
     - Render a **Dual Conversion Card** (localized in `bg`, `en`, `ru`, `ua`):
       - **Homeowner box:** *"Търсите подобен майстор в {City}?"* -> Primary CTA to `/{lang}/create-task?category={task.category}&city={task.city}` (*"Публикувай подобна задача за 60 сек"*) + link to `/{lang}/professionals?category={task.category}&city={task.city}`.
       - **Specialist box:** *"Изпълнявате такива поръчки?"* -> Secondary CTA to `/{lang}/profile/professional` (or `/{lang}/register?intent=professional` if logged out) to get instant email/Telegram invites when a new task in `{Category}` is posted.
     - For the **task owner** on an archived `>21d` task: show the existing 1-click **Reopen** CTA (`/{lang}/create-task?reopen=true&originalTaskId={task.id}`) so a still-needed task can be reposted fresh.
4. **Feeds — `TaskRepository` (`src/server/tasks/task.repository.ts`) & Browse Page:**
   - Remove `'cancelled'` from `findFeaturedTasks()` (fixes the bug where cancelled tasks like the July Plovdiv chandelier task were promoted on the homepage and drew `37` visitors in December).
   - In `findOpenTasks()` and `findMany()` (when `filters.status` requests `'open'` and `filters.customerId` is not set — i.e., public browse feed, not "My Posted Tasks"): filter `.gte('created_at', activeCutoffIso)` so pros browsing `/browse-tasks` only see genuinely active tasks (`<= 21` days old).
   - In `findFeaturedTasks()` (homepage showcase examples) and `/browse-tasks` empty-filter fallback: if fewer than `6` active tasks exist, show recent real non-cancelled tasks clearly badged as **Архивирана заявка** so the landing showcase never looks blank while clearly signaling that applications are closed on archived examples.

---

### B. Role Fork + Query Prefill on `/create-task`

**Files:** `src/app/[lang]/create-task/create-task-content.tsx`, `src/components/tasks/task-form.tsx`

1. **URL Query Prefill (`?category=...&subcategory=...&city=...`):**
   - Read `category`, `subcategory`, and `city` from `searchParams` in `CreateTaskContent` (validated against `MAIN_CATEGORIES` and `CITIES`).
   - Pass them as `initialData` into `CreateTaskForm` -> `TaskForm` when not reopening an existing task, so homeowners arriving from *"Почистване във Варна — публикувай задача"* land with Category and City already selected.
2. **1-Click Specialist Fork Banner at Top of `/create-task`:**
   - Compact dismissible switch card above the form:
     *"Предлагате услуги или търсите работа като майстор? Създайте безплатен профил в каталога със специалисти →"* linking to `/{lang}/profile/professional` (if signed in) or `/{lang}/register?intent=professional` (if guest).
   - Directly addresses the `6` reversed `"Търся работа / Предлагаме кетъринг"` posts and funnels pros into `/professionals` where homeowners can hire them.

---

### C. Google Search Console `Soft 404` & `Canonical` Fixes

**Root causes identified in code:**
1. `src/app/[lang]/tasks/[id]/page.tsx` has **no `generateMetadata` at all** — every task page inherits the root layout's title/description and lacks a `<link rel="canonical">` tag! Furthermore, tasks can be visited via both UUID (`/tasks/e5377d9f-...`) and slug (`/tasks/sobraty-kuhnyu-sofia...`), creating duplicate URLs.
2. `src/app/[lang]/professionals/[id]/page.tsx` has `generateMetadata` with `title`/`description`, **no `alternates.canonical`**, and can also be accessed by UUID or slug.
3. `src/app/sitemap.ts` emits **4 locale URLs (`en`, `bg`, `ru`, `ua`)** for every task and every professional profile (`4 x (tasks + pros)`), including thin profiles that only have a `professional_title` with no `bio`/`services` or `is_banned = true`, and includes `/giveaway` at `0.8` priority across all 4 locales.

**Fixes:**
1. Add `generateMetadata` to `src/app/[lang]/tasks/[id]/page.tsx`:
   - Unique localized `<title>` (`{taskTitle} — {City} | Trudify`) and `<meta name="description">`.
   - Canonical URL always pointing to the canonical slug (`https://trudify.com/${lang}/tasks/${task.slug || task.id}`), consolidating UUID visits onto the slug URL.
2. Update `generateMetadata` in `src/app/[lang]/professionals/[id]/page.tsx`:
   - Canonical URL always pointing to `https://trudify.com/${lang}/professionals/${professional.slug || professional.id}`.
   - If a profile is completely empty (no `bio`, no `services`, and `0` reviews/completed tasks), set `robots: { index: false, follow: true }` until filled so Google does not flag blank profiles as `Soft 404`.
3. Tighten `src/app/sitemap.ts`:
   - Tasks: emit only active or high-content slugged tasks (exclude `seed-data-cleanup` and test tasks) in `'bg'` plus `task.source_language` (if different from `'bg'`), instead of 4 duplicate locales.
   - Professionals: filter `.eq('is_banned', false)` and require `slug IS NOT NULL` and `(bio IS NOT NULL OR services IS NOT NULL)` in `'bg'` (primary market locale), eliminating thin UUID Soft-404 URLs from the sitemap.

---

### D. Homeowner CTA Flip + 10 BG 2027 Pricing Guides

#### 1. Fix Article Layout & Existing 5 BG Articles
- **`src/app/[lang]/[slug]/page.tsx`:**
  - Currently `CTASection` at the bottom of every article sets `primaryButton` to `browseTasks` (pro job board) and `secondaryButton` to `create-task`.
  - Flip based on `article.category`: for `'for-professionals'` articles (`tarsya-rabota-v-bulgaria`), keep `browse-tasks` + `profile/professional`; for all homeowner articles (`'pricing'`, `'guides'`, `'tips'`), make **Primary CTA = Post a Task (`/{locale}/create-task` or article's prefilled create-task href)** and **Secondary CTA = Browse Verified Specialists (`/{locale}/professionals`)**.
- **Existing BG pricing articles (`pochistvane-apartament-ceni.ts`, `premestvane-ceni-bulgaria.ts`, `hamali-burgas-ceni.ts`, `nameri-majstor-lesno.ts`):**
  - Update `relatedLinks` so *"Намери чистачка / майстор"* links to `/bg/create-task?category=...` and `/bg/professionals?category=...` (never `/bg/browse-tasks` for homeowner CTAs).
  - Refresh titles, meta titles, and `updatedAt` timestamps for **2027** (`Цени ... 2027`) ahead of Jan 1, 2027 for higher Google SERP CTR.

#### 2. 10 New BG 2027 Homeowner Pricing Guides (`src/features/blog/lib/articles/bg/`)
Selected directly against Trudify's deepest verified pro supply (`handyman: 67`, `cleaning: 62`, `renovation/finishing: 49`, `plumber: 39`, `plastering/tiles: 39`, `electrician: 34`, `furniture: 25`) and top cities (`Sofia: 115`, `Varna: 24`, `Burgas: 23`, `Plovdiv: 17`), all priced in **EUR (€)**:

| # | Slug (`/bg/<slug>`) | Target BG Search Query | Prefilled Homeowner CTA | Matching Supply |
|---|---|---|---|---|
| 1 | `elektrotehnik-ceni` | `електротехник цени`, `ел услуги цени 2027` | `/bg/create-task?category=handyman` | 34 electricians |
| 2 | `vodoprovodchik-ceni` | `водопроводчик цени`, `ВиК услуги цени 2027` | `/bg/create-task?category=handyman` | 39 plumbers |
| 3 | `sglobyavane-na-mebeli-ceni` | `сглобяване на мебели цени`, `монтаж на кухня цена` | `/bg/create-task?category=furniture-work` | 25 furniture pros |
| 4 | `shpaklovka-i-boyadisvane-ceni` | `шпакловка и боядисване цени на м2 2027` | `/bg/create-task?category=finishing-work` | 39 plaster/paint pros |
| 5 | `lepene-na-plochki-ceni` | `лепене на плочки цена на квадрат 2027` | `/bg/create-task?category=finishing-work` | 36 tilers |
| 6 | `remont-na-banya-ceni` | `ремонт на баня цена 2027`, `ремонт на баня до ключ` | `/bg/create-task?category=finishing-work` | 49 renovation pros |
| 7 | `domashen-maystor-sofia-ceni` | `домашен майстор София цени`, `дребни ремонти София` | `/bg/create-task?category=handyman&city=sofia` | 115 Sofia pros |
| 8 | `pochistvane-sofia-ceni` | `почистване на апартамент София цени`, `чистачка София` | `/bg/create-task?category=cleaning-services&city=sofia` | 62 cleaning pros |
| 9 | `pochistvane-varna-ceni` | `почистване на апартамент Варна цени`, `почистване след ремонт Варна` | `/bg/create-task?category=cleaning-services&city=varna` | 24 Varna pros |
| 10 | `pochistvane-burgas-ceni` | `почистване на апартамент Бургас цени`, `чистачка Бургас` | `/bg/create-task?category=cleaning-services&city=burgas` | 23 Burgas pros |

Each article follows the exact structure that made `pochistvane-apartament-ceni.ts` rank #1:
- Practical EUR price tables (by job size / m² / city), hidden-cost warnings, 5-point hiring checklist, 4–5 rich `FAQJsonLd` items, `ArticleJsonLd`, `BreadcrumbJsonLd`, internal cross-links between related guides, and direct prefilled CTAs to `/bg/create-task` and `/bg/professionals`.

---

## 4. Verification Plan

1. **Static & Build Checks (Node 24):**
   - `npm run check` (`tsc --noEmit` + `eslint .`) passes cleanly.
   - `npm run build` succeeds and pre-renders all `15` BG static article routes via `generateStaticParams()`.
2. **Functional & API Checks:**
   - Task `>21d` old or `cancelled`: `POST /api/tasks/[id]/reveal-contact` and `POST /api/applications` return `410`; task detail page renders `200 OK` with canonical slug tag and Dual Conversion Card instead of Apply/Phone buttons.
   - `/bg/create-task?category=cleaning-services&city=varna` pre-selects Cleaning Services + Varna and displays the specialist profile fork banner.
   - `/sitemap.xml` excludes banned/thin profiles and seed/cancelled tasks, and includes all 15 BG articles.
3. **Post-Deploy Check (60 days later):**
   - Re-run the Vercel 30-day funnel + Supabase cohort SQL to score against the Summer 2027 table in Section 2.
