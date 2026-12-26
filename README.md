<<<<<<< HEAD
# Rehoboth Trust Website

The website for Rehoboth Trust, a Tamil Nadu NGO founded by D. P. S.
Jothiprakash in 1996, serving tribal, coastal and underserved communities
around Sholavaram. Built as a monorepo.

```
client/   Next.js 16 (App Router) + Tailwind v4 + shadcn/ui (Radix) + Framer Motion + Lenis + /admin panel
server/   Express + TypeScript API: MongoDB models, JWT admin auth, stories/news CRUD
```

## Status: Phase 2 in progress (backend, admin panel, donations, bilingual routing)

- [x] Admin panel (`client/src/app/admin`): a `/admin/login` page (public)
      and an `/admin` route group gated by a server-side session check
      (`getAdminSession` in `lib/admin-session.ts`, which forwards the
      incoming request's cookies to `GET /api/v1/auth/me`) that redirects
      to `/admin/login` when not authenticated. Dashboard with live
      story/news counts, a Stories and a News section each with a table,
      create/edit forms (React Hook Form + Zod, mirroring the server's
      validation), publish/featured toggles, and delete with a confirm
      prompt. The public `Navbar`/`Footer`/`StickyDonateBar` are hidden on
      every `/admin/*` route; admin pages are `robots: noindex`.
- [x] Added shadcn/ui primitives needed for the admin forms: `input`,
      `textarea`, `label`, `alert`, `table`, `switch`.
- [x] Verified end-to-end against the real dev servers (Next on
      `:3000`, Express + a temporary in-memory MongoDB on `:4000`): login
      sets the `rt_session` cookie, the Next server-rendered dashboard
      picks it up and shows live counts, create/edit/delete for both
      stories and news round-trip through the SSR list pages, and logout
      correctly drops back to the `/admin/login` redirect. `tsc --noEmit`,
      `eslint .` and `next build` all clean for `client`.

- [x] MongoDB connection (`src/db/connect.ts`, Mongoose) and three models:
      `AdminUser` (bcrypt password hash, `admin`/`superadmin` role),
      `Story` and `NewsItem` (both with `published`/`featured` flags and a
      unique `slug`).
- [x] JWT admin auth over an httpOnly cookie (`rt_session`): `POST
      /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET
      /api/v1/auth/me`; `requireAuth` / `requireRole` middleware for
      protected routes.
- [x] `npm run seed:admin --workspace=server` (reads `ADMIN_NAME` /
      `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the environment) to create the
      first admin, since there's no public registration endpoint.
- [x] Stories and news: public read-only routes (`GET /api/v1/stories`,
      `GET /api/v1/stories/:slug`, same shape for `/news`) return only
      `published: true` documents; admin CRUD routes
      (`/api/v1/stories/admin/...`, `/api/v1/news/admin/...`) are behind
      `requireAuth` and a Zod body schema.
- [x] Centralised error handling (`HttpError`, `errorHandler`) and request
      validation (`validateBody` + per-resource Zod schemas — the update
      schema intentionally carries no `.default()`s, so a `PATCH` that
      omits a field leaves it unchanged instead of resetting it).
- [x] Verified end-to-end against a temporary in-memory MongoDB: seed →
      login → `/me` → create/list/update/delete story and news item →
      auth rejected without a cookie → bad login rejected → logout. `tsc
      --noEmit`, `eslint .` and `npm run build` all clean for `server`.

- [x] Razorpay donations: `Donation` model (amount stored in paise,
      `status: created|paid|failed`); `POST /api/v1/donations/order`
      (creates a Razorpay order + a `created` donation record), `POST
      /api/v1/donations/verify` (HMAC-checks the checkout callback and
      marks the donation `paid`), `POST /api/v1/donations/webhook`
      (HMAC-checks Razorpay's own `payment.captured`/`payment.failed`
      events — the resilient path if the donor closes the tab before the
      client-side callback fires), `GET /api/v1/donations/admin/all`
      (`requireAuth`). All three Razorpay env vars
      (`RAZORPAY_KEY_ID`/`_KEY_SECRET`/`_WEBHOOK_SECRET`) are optional: the
      donation routes return `503` instead of the server failing to boot
      when they're unset.
- [x] `client/src/app/donate`: amount tiles from `donateTiers` (honours
      `?amount=` from `DonateBand`'s links) plus a custom-amount field,
      a donor details form (React Hook Form + Zod), and the Razorpay
      Checkout popup loaded on demand (`lib/razorpay.ts`) — the client
      never holds a Razorpay key itself; it gets `keyId` from the
      order-creation response.
- [x] Verified for real, not just compiled: ran the server against a
      temporary in-memory MongoDB with **fake** Razorpay credentials — the
      order-creation request actually reached Razorpay's live API over the
      network and came back `401 BAD_REQUEST_ERROR: Authentication
      failed`, confirming the request shape and SDK wiring are correct.
      Separately seeded `Donation` records directly and hit `/verify` and
      `/webhook` with hand-computed HMAC signatures: a wrong signature is
      rejected (`400`) and the correct one marks the donation `paid`, for
      both the client-callback path and the webhook path. Confirmed the
      donate page's `?amount=` pre-fill renders the right tier highlighted
      and the right button total via the live Next dev server. **Not
      tested:** an actual Razorpay Checkout popup completing a real
      payment — that needs real (even test-mode) Razorpay keys, which
      weren't supplied.

- [x] Bilingual `/en`/`/ta` routing: every public route now lives under an
      `app/[locale]` segment (`/en/about`, `/ta/about`, …); `/admin` stays
      outside it and is English-only. `client/src/middleware.ts` redirects
      a localeless URL (`/about`) to the right one, detected from a
      `NEXT_LOCALE` cookie, else the `Accept-Language` header, else English.
      Content lives in two parallel dictionaries with the same shape —
      `client/src/content/site.ts` (English) and `site.ta.ts` (Tamil) —
      selected via `getDictionary(locale)` in `content/i18n.ts`. A language
      switcher in the navbar swaps locale on the current page. `sitemap.ts`
      lists both locales per route; each page sets `hreflang` alternates.
      Both locales are statically generated (`generateStaticParams`) for
      every route, including the five `/our-work/[slug]` pillar pages.
- [x] The Tamil copy was translated by Claude, including the two Bible
      verses (Genesis 26:22, 2 Corinthians 9:7). **It has not been reviewed
      by a native Tamil speaker or the Trust** — have someone fluent check
      `site.ta.ts` before launch, especially the verses, which should be
      checked against whichever Tamil Bible translation the Trust prefers.
- [x] Verified against the live dev server: `/` redirects to `/en` (or to
      `/ta` when the request's `Accept-Language` prefers Tamil); `/en` and
      `/ta` both render with the right language throughout (nav, hero,
      forms, donate page, stub pages, per-page `<title>`/OG/Twitter
      metadata); `/admin/*` is untouched by the locale middleware and
      still works. `npx tsc --noEmit`, `npx eslint .` and `npx next build`
      (full static export of every route × both locales) all clean.

**Not yet done (by design, later phases):** Cloudinary image uploads (the
admin forms take raw image URLs, not file uploads) and automated tests.

## Hardening round (2026-12-19)

A full audit of both apps for correctness, security and production
readiness, prompted by a request to find and fix issues and bring the
codebase to a professional/production standard. `tsc --noEmit`, `eslint .`
and a full build were clean on both apps going in — these are real bugs
and gaps a clean lint/build pass doesn't catch, not lint fallout.

- [x] **Bug:** `POST /api/v1/auth/login` compared the submitted email to
      `AdminUser.email` (stored lowercase) without normalising it first, so
      a correct password with a differently-cased email (e.g.
      `Admin@Example.com`) was rejected as "Invalid email or password".
      Fixed in `auth.controller.ts` to lowercase/trim before the lookup.
- [x] **Security:** no rate limiting existed anywhere in the API — the
      login route had no brute-force protection, and donation-order
      creation (which calls the Razorpay API and writes a DB row per hit)
      had no abuse cap. Added `express-rate-limit`
      (`middleware/rate-limit.middleware.ts`): a 300-req/15-min backstop on
      all of `/api/v1`, a 10-attempt/15-min cap on `/auth/login`, and a
      20-req/hour cap on `/donations/order`. Also added
      `app.set("trust proxy", 1)` in `app.ts` — required for the limiter
      (and `secure` cookies) to see the real client IP once the server sits
      behind Render/Vercel's proxy instead of the proxy's own address.
- [x] **Security:** the Razorpay payment-verify and webhook signature
      checks compared HMAC digests with plain `!==`, which leaks timing
      information an attacker can use to guess a valid signature byte by
      byte. Replaced with a constant-time `crypto.timingSafeEqual`
      comparison (`safeEqualHex` in `donations.controller.ts`).
- [x] **Robustness:** donation `amount` had no upper bound beyond
      "positive" — capped at ₹10,00,000 per order in
      `validation/donation.schema.ts` as a sanity limit against a typo'd
      amount or scripted abuse of the order-creation endpoint.
- [x] **Scalability:** every list endpoint (`stories`, `news`, `donations`
      — public and admin) ran an unbounded `find()`. Added a defensive
      `.limit(200)` to each; this is a safety cap, not real pagination, and
      doesn't change the response shape any caller depends on.
- [x] **Consistency:** `DonateForm`'s "give anonymously" `Switch` read its
      value via `useWatch` + wrote it via `setValue`, the exact
      controlled-input anti-pattern already fixed in the admin forms (see
      `StoryForm`/`NewsForm`) — switched to `Controller`, matching the rest
      of the codebase.
- [x] **Production readiness:** added `app/[locale]/error.tsx` (a branded
      error boundary for public-route render errors, with a "Try again"
      button) and `app/global-error.tsx` (a dependency-free fallback for
      the rare case the root layout itself throws — Next renders this in
      place of the whole document, so it can't rely on globals.css or
      shared components). Previously any render error fell through to
      Next's default, unbranded error page.
- [x] **Deprecation:** `next build` warned that the `middleware.ts`
      convention is deprecated in Next 16 in favour of `proxy.ts`. Ran
      Next's own codemod (`npx @next/codemod@canary middleware-to-proxy .`)
      to migrate `client/src/middleware.ts` → `client/src/proxy.ts`
      (function renamed `middleware` → `proxy`, logic unchanged); confirmed
      the warning is gone on rebuild.
- [x] Verified: a smoke test against a temporary in-memory MongoDB
      confirmed the email-casing login fix, the donation amount cap
      rejecting an oversized request, and the login rate limiter actually
      returning `429` after repeated attempts. `tsc --noEmit`, `eslint .`
      and a full `next build` (all 46 routes) are clean on both apps after
      every change in this round.

**Still open, not in this round's scope:** Cloudinary image uploads,
automated tests, and the TODOs already listed above (bank/registration
details, trustee list, real photography, Tamil-copy native review, etc.)
— none of these are "bugs", they're product content/decisions blocked on
information only the Trust has.

## Dynamic admin panel: site settings (2026-12-21)

Previously the trust's name/tagline, founder bio, contact details and
social links only lived in the static `client/src/content/site.ts` /
`site.ta.ts` dictionaries — changing any of them meant editing code and
redeploying. This round moved that subset ("core identity & contact") into
MongoDB and added an admin UI to edit it; everything else in those two
files (nav, footer, pillars, legal pages, stats, journey, etc.) is
unchanged and still static.

- [x] **Server:** a singleton `SiteSettings` document
      (`models/site-settings.model.ts`) holding `en`/`ta` locale content
      (name, taglines, founder bio, address/secondary-address labels — the
      bits that genuinely read differently per language), a shared
      `contact` block (address lines, phones, email, WhatsApp — identical
      in both languages today), a new `bankDetails` block (account
      name/number, IFSC, bank, branch, UPI ID — never published anywhere
      before; starts all-empty), and `social` links. `GET
      /api/v1/settings` is public and lazily creates the document from
      `config/site-settings-defaults.ts` (an exact mirror of today's
      `site.ts`/`site.ta.ts` content) on first read, so nothing changes
      before an admin edits anything. `PATCH /api/v1/settings` is
      `requireAuth`-gated and Zod-validated
      (`validation/site-settings.schema.ts`); the admin form always
      submits the whole document, so — unlike the Stories/News `PATCH`
      schemas — there's no `.partial()` involved and no default-reset
      pitfall to guard against.
- [x] **Client merge layer:** `content/dynamic.ts`'s `getContent(locale)`
      (Server Components) and the new `SiteSettingsProvider` +
      `useLocaleContent(locale)` (Client Components, via React Context
      populated once in the root layout) both overlay the DB-backed
      `site`/`founder`/`contact`/`social`/`bankDetails` fields onto the
      static per-locale dictionary, so every existing call site that used
      to destructure `getDictionary(locale)` keeps the same shape. If the
      API is unreachable, `lib/site-settings.ts` falls back to the static
      content files directly (same defensive pattern as the Razorpay
      routes) instead of breaking the page.
- [x] **Admin UI:** `/admin/settings` (`components/admin/site-settings-form.tsx`)
      — English/Tamil side-by-side fields for identity and founder bio, a
      shared contact section, a bank-details section (shown on the public
      Contact page only once at least one field is filled in), and a
      `Label | https://...`-per-line social links field, matching the
      existing News/Stories form conventions (newline-separated lists).
- [x] **Caching:** the public fetch uses Next's ISR (`revalidate: 60`,
      tagged `"site-settings"`) so locale pages stay statically generated.
      Saving the settings form also calls a same-origin
      `POST /api/revalidate-settings` (admin-session-gated) that calls
      `revalidateTag("site-settings", { expire: 0 })` — Next 16 deprecated
      the single-argument form and `updateTag` only works inside Server
      Actions, not Route Handlers — so an edit is visible on the public
      site immediately instead of after up to a minute.
- [x] Verified end-to-end against a temporary in-memory MongoDB: public
      `GET` returns the seeded defaults verbatim, `PATCH` without a
      session is `401`, an invalid payload (bad email) is `400`, and a
      valid `PATCH` persists and is reflected by a subsequent `GET`. Then
      against the real dev servers: logged in, `PATCH`ed a name/tagline/
      bank-details change, called the revalidate route with the same
      session cookie, and confirmed `/en`, `/ta` and `/en/contact` (new
      bank-details card) all reflected the change immediately, and that
      the admin settings page itself renders pre-filled with live DB
      values. `tsc --noEmit`, `eslint .` and `next build` all clean on
      both apps.

## Automatic social media feed (2026-12-21)

Pulls recent posts from YouTube, Instagram and Facebook and shows them on
the site automatically — no manual copy-pasting of posts. Scoped (via
`AskUserQuestion`) to all three platforms, shown as both a 3-post preview
on the home page and the full feed on the `/media` page (replacing its
coming-soon stub once at least one platform has posts).

- [x] **YouTube — no credentials needed:** every public channel publishes
      an Atom feed of its uploads at
      `https://www.youtube.com/feeds/videos.xml?channel_id=...` — used
      instead of the quota-limited, API-key-gated Data API. Parsed with
      `fast-xml-parser` in `services/social-feed.service.ts`. The channel
      ID is public information (it's visible on the channel itself), so
      it's a normal admin-editable `SiteSettings` field
      (`socialFeed.youtubeChannelId`, edited at `/admin/settings` →
      "Automatic social media feed") rather than a server secret.
- [x] **Instagram & Facebook — real secrets, server-only:** both need a
      registered Meta developer app and an access token
      (`INSTAGRAM_ACCESS_TOKEN`/`INSTAGRAM_BUSINESS_ACCOUNT_ID`,
      `FACEBOOK_PAGE_ID`/`FACEBOOK_PAGE_ACCESS_TOKEN`), which the Trust
      doesn't have yet. Unlike the YouTube channel ID, these are genuine
      secrets (a leaked token could post as the Page/read its insights),
      so they're **server env vars only** — never stored in
      `SiteSettings` or returned by any API response, and not editable
      from the admin UI at all, by design. Each platform's fetch function
      in `social-feed.service.ts` simply returns `[]` when its env vars
      aren't set; `GET /api/v1/social-feed` merges whichever platforms
      are configured (today, in practice, just YouTube) and never errors
      because one platform isn't set up.
- [x] `GET /api/v1/social-feed` (public) merges all platforms, sorts by
      date and caches the result in memory for 10 minutes — enough to
      avoid hammering YouTube/Graph API on every page view without
      needing Redis or a cron job for something this low-traffic.
- [x] Client: `components/common/social-post-card.tsx` (shared by the
      home preview and the `/media` grid — generic lucide icon + the
      platform's name as text, since lucide-react dropped the actual
      brand glyphs, same as `SocialIcons`), `components/home/social-feed-preview.tsx`
      (renders nothing if the feed is empty, rather than an awkward blank
      section), and the `/media` page itself (falls back to its original
      `ComingSoonPage` stub when the feed is empty, so nothing changes
      today versus before this round). `next.config.ts` needed new
      `images.remotePatterns` entries for the three platforms' thumbnail
      CDNs (`*.ytimg.com`, `*.cdninstagram.com`, `*.fbcdn.net` — all
      wildcarded since each uses several/rotating subdomains).
      `lib/social-feed.ts` fetches with `revalidate: 600` tagged
      `"social-feed"`; saving the admin settings form also revalidates
      this tag (alongside `"site-settings"`) so a changed YouTube channel
      ID takes effect immediately.
- [x] Verified against real, live data — deliberately, not a mock: fed
      the service a real public YouTube channel ID (Google Developers')
      and confirmed the RSS parsing produces correct `title`/`url`/
      `thumbnail`/`publishedAt` for real videos. Then end-to-end against
      the real dev servers: `GET /api/v1/social-feed` is `{"posts":[]}`
      before any channel ID is set; set one via the authenticated
      `PATCH /api/v1/settings` flow and confirmed real video data on both
      the home page preview and `/en/media`/`/ta/media`; cleared the
      channel ID again and confirmed the home section disappears and
      `/media` correctly falls back to the coming-soon stub. Instagram/
      Facebook couldn't be verified the same way — no real Page/Business
      account or token exists yet — but the code path (skip when env vars
      are unset) is exercised by the YouTube-only tests above. `tsc
      --noEmit`, `eslint .` and `next build` all clean on both apps.

**Still open:** Instagram/Facebook need a developer to actually register
a Meta app, generate a long-lived Page access token, and set the four env
vars above — that's product/ops work on Meta's side, not something to
build further in code.

## Donate page redesign (2026-12-21)

Redesigned the Razorpay donate page (`/donate`) for a more professional,
trust-building payment experience. No change to the payment logic itself —
order creation, signature verification and the Razorpay checkout handler
in `components/donate/donate-form.tsx` are untouched; only presentation and
layout changed.

- [x] **Two-column layout:** `app/[locale]/donate/page.tsx` now splits into
      a form column and a new `components/donate/donate-trust-panel.tsx`
      sidebar (mission blurb, 4 mini animated stat cards, and the existing
      `trustStrip` badges + security note). Mobile shows the form first
      (`order-1`/`order-2` flipped on `lg:`), desktop shows the trust panel
      on the left, `lg:sticky` so it stays in view while scrolling the form.
- [x] **Form polish:** numbered section labels ("Choose amount" /
      "Your details"), larger amount-tier tiles with a gold checkmark badge
      on the selected tile, a `₹` prefix on the custom-amount input, an
      "Accepted payment methods" row (generic `CreditCard`/`Smartphone`/
      `Landmark`/`Wallet` icons + text — no brand logos, same convention as
      `SocialIcons`/`WhatsAppButton` since lucide-react dropped real brand
      glyphs), a `fieldset`-disabled form + spinner while `stage ===
      "processing"`, and a redesigned success state (animated check,
      actual donated amount, "Return to homepage" / "See our work" links).
- [x] New copy added to `content/site.ts`/`site.ta.ts` (EN + TA): extended
      `donateForm` (payment-method labels, custom-amount copy, thank-you
      template) and a new `donatePage` dict (`whyGiveEyebrow`,
      `whyGiveTitle`, `trustEyebrow`, `impactEyebrow`) — no new real-world
      facts invented, only chrome strings for existing data.
- [x] Verified: `tsc --noEmit`, `eslint .` and `next build` clean on the
      client. Rendered both `/en/donate` and `/ta/donate` against a live
      dev server (temporary in-memory MongoDB backend) and confirmed in the
      actual HTML output — not just code review — that the two-column grid,
      sticky panel, all new EN/TA copy, the payment-method row, the `₹`
      prefix and the `fieldset` all render correctly, with no runtime
      errors on either locale.

**Found, not introduced, by this round:** while checking the rendered HTML,
`trustStrip`'s `"Udyam-registered; trust deed and 12A/80G [TODO: confirm]"`
detail text renders its literal `[TODO: confirm]` to real visitors. This is
pre-existing content already live on the home page too (the donate page's
trust panel just reuses the same `trustStrip` array) — not something this
redesign introduced, and not fixed here since it needs the Trust to confirm
the actual 12A/80G status, not invented copy. See the "Placeholders / TODOs"
list below.

## Automatic social media feed: UI/UX polish (2026-12-21)

Two follow-up rounds to the "Automatic social media feed" round above — the
data/API layer never changed in either, only the presentation.

**Round 1 — card/layout polish** ("section add ui and ux professional
level"): `SocialPostCard` gained three variants (`grid`/`featured`/`compact`),
a translucent platform badge pill overlaid on the thumbnail itself (not just
below it), a centred play-button overlay on YouTube thumbnails, and the
post's actual published date shown on every card (previously not shown
anywhere, unlike the News cards). A "Follow us" row (`SocialIcons`) was
added reusing the existing admin-editable `social` links.

**Round 2 — split into separate per-platform sections** ("yanakku youtube
section and instagram section and facebook section nu thani thani ya
venu" — wanted them separate, not merged): replaced the single merged,
date-sorted feed (and its platform filter tabs) with one independent
`<Section>` per platform — YouTube, Instagram, Facebook — each with its own
heading, each quietly absent if that platform has no posts yet. New shared
`components/common/social-platform-section.tsx` renders either a `"preview"`
layout (home page: 1 large featured post + up to 2 small "compact" list
cards) or a `"full"` layout (`/media`: plain equal grid of everything for
that platform) for a given platform's already-filtered post list.
`components/home/social-feed-sections.tsx` (home) and `app/[locale]/media/page.tsx`
each fetch the merged feed once, split it by platform, and render a
`SocialPlatformSection` per platform present — alternating `default`/`muted`
tone between them for visual rhythm, each with its own anchor id
(`#youtube-feed` etc.) so the home page's "View all" button can deep-link
straight to that platform's section on `/media`. The old tab-filter
component (`components/media/media-feed.tsx`) was deleted since every
platform is now always its own section rather than a toggle. The "Follow
us" row moved to a single page-level line on `/media` (above all three
sections) rather than being repeated per platform.
- [x] New copy added to `content/site.ts`/`site.ta.ts` (EN + TA):
      `socialFeed.followUs`, `postsCountOne`, `postsCountOtherTemplate`,
      `youtubeTitle`, `instagramTitle`, `facebookTitle` (the old, now-unused
      `filterAll` string was removed along with the tab filter).
- [x] Verified against real, live data (not mocked) after each round:
      seeded a temporary backend's `SiteSettings` with a real YouTube
      channel ID (Google Developers') and `social` follow-links, forced the
      existing dev server's ISR cache to revalidate via the authenticated
      `/api/revalidate-settings` route, then fetched `/en`, `/en/media` and
      `/ta/media` from the running dev server and grepped the actual
      rendered HTML — not just code review — to confirm the featured/compact
      layout, the platform badge overlay, the play-button circle, real
      dates, the EN/TA post-count strings, the per-platform section anchors,
      and (correctly) only the YouTube section rendering since Instagram/
      Facebook have no real posts yet, all with no runtime errors.
      `tsc --noEmit`, `eslint .` and `next build` all clean on the client
      after each round.

**Round 3 — cap each platform to its latest 6** ("youtube laa 6 tha
errukkukka nu instagram laa 6 tha errukka nu facebook laa 6 tha errukka
nu" — Tanglish: each platform should only ever have 6): the cap now lives
server-side in `social-feed.service.ts`, not just in the frontend slice —
`fetchYoutubePosts`/`fetchInstagramPosts`/`fetchFacebookPosts` each sort by
recency and `.slice(0, POSTS_PER_PLATFORM)` (6) before merging, so the
YouTube RSS feed's up-to-15 entries (and Instagram/Facebook's Graph API
`limit` param) are capped at the source — one very active platform can no
longer crowd the others out of a shared total cap. `MAX_POSTS` is now just
`POSTS_PER_PLATFORM * 3`, a defensive cap on the merged list, not the real
limit. The client's home preview (`SocialPlatformSection`, `layout="preview"`)
was bumped from slicing to 3 to slicing to 6, matching the full `/media`
list exactly (1 large featured post + 5 small "compact" list cards, instead
of 1 + 2) — since the backend cap means there's never more than 6 to show
either way. Verified against real data again: confirmed the backend
endpoint returns exactly 6 YouTube posts (down from 15), and that both
`/en` and `/en/media` render exactly 6 unique videos each (checked by
counting unique `youtube.com/watch?v=...` URLs in the rendered HTML, since
Next's embedded RSC payload duplicates visible text and makes a plain
text-occurrence count unreliable). `tsc --noEmit`, `eslint .` and
`next build` clean on both client and server.

**Round 4 — horizontal slider on mobile** ("mobile device laa youtube
section slider laa venu" — Tanglish: wants it as a slider on mobile):
stacking 1 featured card + 5 compact cards vertically made the section very
tall on a phone. `SocialPlatformSection`'s `"preview"` layout now renders
two alternatives and lets Tailwind's `lg:` breakpoint pick one — below
`lg`, a horizontally swipeable, scroll-snapped row of all 6 cards
(`overflow-x-auto snap-x snap-mandatory`, each card `w-[78%] sm:w-[45%]
shrink-0 snap-start`, bleeding to the screen edge via negative margins
matching `container-site`'s own padding); at `lg` and up, the original
featured + compact magazine grid. No carousel library — plain CSS scroll-
snap, so swipe gestures are native and no JS is needed. Added a
`.scrollbar-hide` utility to `globals.css` (hides the scrollbar chrome,
keeps the scrolling itself) since Tailwind doesn't ship one. `/media`'s
`"full"` layout (plain equal grid) was intentionally left alone — the
request was specifically about the home page section, and a dedicated
listing page doesn't need a slider the way a short home preview does.
- [x] Verified against real data: fetched `/en` and `/ta` from the running
      dev server and confirmed in the rendered HTML that the slider
      container (`snap-x snap-mandatory`, `lg:hidden`) and the desktop grid
      (`hidden lg:grid`) both render, the `scrollbar-hide` class is applied,
      and there are still exactly 6 unique videos total — the slider and
      the grid are two responsive presentations of the same 6 posts, not
      duplicated content. Confirmed `/media` is unaffected (no slider
      markup there). `tsc --noEmit`, `eslint .` and `next build` all clean.

## Server log file (2026-12-21)

Requested as "log file add". The server already logged every request via
`pino-http`, but only to the terminal — closing the terminal lost the
history. `server/src/config/logger.ts` now creates a single shared `pino`
instance that writes to **both** stdout and `logs/app.log` (via
`pino.multistream`, no new dependency — `pino` already ships this), and
`app.ts` passes it into `pinoHttp({ logger })` instead of letting
`pino-http` create its own. `index.ts`'s startup/fatal-error messages
(previously plain `console.log`/`console.error`) now go through the same
logger too, so they land in the file as well. `logs/` is gitignored (never
commit raw request logs — may contain IPs, headers). New optional
`LOG_LEVEL` env var (default `info`) controls verbosity; see
`.env.example`.

- [x] Verified by actually running the real server (not just code review):
      started it fresh with an empty `logs/` directory, confirmed
      `logs/app.log` was created, and that the startup message, a
      successful request, and a 404 all appeared in the file in the same
      JSON shape as stdout. `tsc --noEmit`, `eslint .` and `npm run build`
      all clean.

## Fixed: /admin crashed with a 500 when the API server wasn't running (2026-12-21)

The user's own `npm run dev` in `client/` hit a real bug (reported as "fix
the error", with a pasted stack trace): `GET /admin` returned a 500,
`TypeError: fetch failed` from `getAdminSession` (`lib/admin-session.ts`).
Root cause had two parts:

1. **Environment, not code:** port 3000 was still held by an old, unrelated
   `next dev` process (PID 28700, running since earlier that day, not
   started by this session) — confirmed via `Get-NetTCPConnection`, stopped
   with the user's explicit OK via `Stop-Process`. Separately, **the real
   API server was never running on port 4000 at all** (`server/.env` still
   doesn't exist — this project has never had a persistent backend up, only
   temporary in-memory-MongoDB verification servers started for testing
   during this session).
2. **A real code bug, independent of #1:** `getAdminSession` didn't catch a
   network-level fetch failure (as opposed to a non-2xx HTTP response,
   which it already handled) — so whenever the API server is unreachable
   for *any* reason, every `/admin/*` page crashed with an uncaught
   exception instead of just redirecting to `/admin/login` like it does for
   "not logged in". Fixed to catch and return `null` (same fail-soft
   pattern as `getSiteSettings`/`getSocialFeed`). `components/admin/login-form.tsx`
   had the same gap on the submit path — a network failure during login
   left the form silently stuck instead of showing an error — now catches
   and shows "Could not reach the server. Is it running?".
- [x] Verified against the user's own running dev server (not a temporary
      one): confirmed `/admin` now 307-redirects to `/admin/login` (not a
      500) and `/admin/login` renders the sign-in form cleanly, both while
      the real API server was still down. `tsc --noEmit`, `eslint .` and
      `next build` all clean; confirmed the user's live dev server kept
      working after the build (same `.next` directory).

**Still unresolved:** the real backend has still never been run for this
project — `server/.env` doesn't exist. See "Automatic social media feed"
above for the Instagram/Facebook access tokens the user said they have
ready; a real `MONGODB_URI` is still needed too before the admin panel can
actually be used (not just fail gracefully).

## SEO audit and implementation (2026-12-22)

Requested as a full NGO-SEO pass: keyword-relevant metadata for every real
page, donation-page SEO, NGO/Organization structured data, technical SEO
(sitemap, robots, canonical/hreflang, OG/Twitter cards), and a written
audit — without inventing any fact (registration numbers, stats,
testimonials) not already in the codebase. Scope was limited to pages that
actually exist; the brief's "Gallery" and "Events" pages don't exist in
this project and were left out rather than invented.

**Critical bug found and fixed — every page shared one canonical URL.**
`app/[locale]/layout.tsx` set a single, path-agnostic
`alternates.canonical`/`languages` value (`/en` or `/ta`) at the layout
level. Because Next's metadata resolution replaces the whole `alternates`
object per segment rather than merging it, and no individual page overrode
it, **every page on the site — About, Donate, Contact, Our Work and every
other route, in both locales — declared its canonical URL as the locale
homepage**, confirmed by curling the rendered HTML
(`/en/about` → `<link rel="canonical" href=".../en">`, not `.../en/about`).
This told search engines the authoritative version of almost every page was
actually the homepage, which would have suppressed indexing of the rest of
the site. Fixed by:
- Adding `pageAlternates(locale, path)` to `src/i18n/config.ts` — builds a
  page's own `canonical` plus `en`/`ta`/`x-default` hreflang alternates.
- Removing the one-size-fits-all `alternates` from the locale layout.
- Adding a correct, page-specific `alternates: pageAlternates(...)` to
  every page's own `generateMetadata` (About, Contact, Donate,
  Get Involved, Media, Our Work + every pillar slug, Stories,
  Transparency, Privacy Policy, Terms, Refund Policy), including a new
  `generateMetadata` for the home page, which previously had none.
- Verified on the running dev server: every page now renders its own
  correct `rel="canonical"` and three `rel="alternate" hreflang="…"` tags
  (`en`, `ta`, `x-default`).

**Missing meta descriptions.** Contact, Donate, Privacy Policy, Terms and
Refund Policy had a `title` but no `description` at all. Added honest,
non-fabricated descriptions for each (`pageHeaders` in both `site.ts` and
`site.ta.ts`), and per-page `openGraph`/`twitter` title+description
overrides so link previews reflect the actual page instead of the generic
site-wide default.

**Structured data (JSON-LD).** The home page already had an `NGO` schema;
added `logo` and a conditional `sameAs` (populated from the admin-edited
social links, never fabricated — omitted entirely while that list is
empty) plus a `WebSite` schema (name + url only; no invented search
action, since there's no real site-search feature). Added a reusable
`breadcrumbJsonLd`/`webPageJsonLd` generator (`src/lib/seo.ts`, rendered
via a new `<JsonLd>` component) and wired a `BreadcrumbList` + `WebPage`
schema into every inner page (About, Contact, Donate, Get Involved, Media,
Our Work, Privacy Policy, Terms, Refund Policy).

**Noindex for permanent stubs.** Stories, Transparency and every
`our-work/[slug]` pillar page render `ComingSoonPage` unconditionally — no
real content exists yet — so they now carry
`robots: { index: false, follow: true }` and were removed from
`sitemap.ts`. `/media` was left indexable and in the sitemap: its stub
state is conditional and resolves itself once the social feed has real
posts (confirmed live — the feed already has a YouTube post, so `/media`
currently renders real content with no noindex, verified on the dev
server).

**Donation-page SEO.** `/donate` already only collects payment details
through Razorpay (no separate donor dashboard/receipt URL exists to worry
about), and `robots.ts` already disallows `/admin` and `/api` — both
satisfy the "don't let private donor/payment info get indexed"
requirement without any change needed. Gave `/donate` a real description
and breadcrumb/WebPage schema (see above) instead of just a bare "Donate"
title.

**GA4 / Search Console readiness.** Neither existed in the codebase before
this round. Added an opt-in `<GoogleAnalytics>` component
(`components/providers/google-analytics.tsx`) that loads GA4's `gtag.js`
only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, and an optional
`verification.google` metadata field read from
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — both render nothing until the user
supplies a real value (no placeholder/fake ID was invented). See
"Placeholders / TODOs" below.

**Image `alt` text / Core Web Vitals — audited, no changes needed.** Every
`alt=""` in the codebase is a deliberately decorative image sitting next to
text that already says the same thing (e.g. the navbar logo mark next to
the site name, pillar card images next to their own heading) — the correct
accessibility pattern, not a gap. Standalone content images already have
real `alt` text (e.g. the founder portrait on `/about`). Above-the-fold
hero images (`Hero`, `PageHero`) already set `priority`; nothing to change.

- [x] `tsc --noEmit`, `eslint .` and `next build` all clean after every
      edit in this round.
- [x] Verified against the running dev server: curled every real page,
      confirmed per-page canonical/hreflang tags, new meta descriptions,
      `robots` noindex on the three stub routes, `sitemap.xml` no longer
      lists them, and `robots.txt` unchanged/correct. Scratch verification
      files deleted afterward.

**Not changed / explicitly out of scope:** no "Gallery" or "Events" page
exists in this project, so those parts of the original brief don't apply.
No registration numbers, certifications, testimonials or impact statistics
were invented anywhere — see "Placeholders / TODOs" for what's still
genuinely missing. This round does not promise any search ranking; it only
removes concrete technical blockers (the canonical bug above, most
importantly) and fills in metadata gaps with real site content.

## Cross-browser / responsive / polish audit (2026-12-22)

Requested as a general "make it feel world-class, work smoothly on every
browser, and respond well on every device" pass. Audited the whole client
by reading through layout, motion, forms and config code (no browser/
screenshot tool is available in this environment, so this was a code-level
audit plus curling the real rendered HTML of the running dev server — not
a visual check). Most of the codebase already followed solid practice from
earlier rounds (per-component `prefers-reduced-motion` handling in every
motion component, `fill`-based `next/image` usage with explicit aspect
ratios to avoid layout shift, a `scrollbar-hide` utility, admin tables
already wrapped in their own `overflow-x-auto` container by shadcn's
`<Table>`, no stray `console.log`s, touch-only momentum scroll left native
in the Lenis setup). Concrete gaps found and fixed:

- **Mobile viewport jump.** `Hero` (home) and `PageHero` (every inner page
  banner) used `min-h-screen` (`100vh`), which on mobile Safari/Chrome
  includes the collapsible address-bar height — the banner visibly resizes
  as the bar shows/hides while scrolling. Switched both to `min-h-dvh`
  (dynamic viewport height), which the admin panel already used
  correctly; public pages hadn't caught up.
- **Touch target size.** The shared `Input` and `Select` trigger
  (`components/ui/input.tsx`, `components/ui/select.tsx`) defaulted to
  `h-8` (32px) — under the ~44px minimum Apple/WCAG recommend for a
  comfortably tappable control, with no override anywhere in the Contact,
  Donate, Volunteer or admin forms. Bumped both to `h-10` (40px); `Select`
  keeps a `size="sm"` variant (now `h-8`) for anywhere compact is still
  wanted. The ₹ prefix in the donate form's custom-amount field already
  centers via `top-1/2 -translate-y-1/2`, so it re-centers automatically
  with no further change.
- **`X-Powered-By: Next.js` header.** Set `poweredByHeader: false` in
  `next.config.ts` — no reason to advertise the framework to every visitor.
- **No web app manifest.** Added `src/app/manifest.ts` (Next's metadata
  route convention, same pattern as `sitemap.ts`/`robots.ts`) so Android
  "Add to Home Screen" gets a real name, theme colour and icon instead of
  a generic browser shortcut. Reuses the existing
  `/brand/logo-square-512.png` — no new asset invented.
- [x] `tsc --noEmit`, `eslint .` and `next build` all clean after every
      change.
- [x] Verified against the running dev server: confirmed `min-h-dvh` and
      the new `h-10` input class actually render, `<link rel="manifest">`
      appears in `<head>` and `/manifest.webmanifest` builds, and the
      `X-Powered-By` header is gone from a live response.

**Not changed, and why:** `<html lang>` is still set by a tiny inline
script (`LocaleScript`) rather than server-rendered per locale — fixing
that properly would require reading the request in the root layout
(`headers()`), which opts the *entire* site out of static generation
(every page is currently prerendered/ISR-cached, `Revalidate: 1m` — see
the build output). That's a worse trade for real users and for "smooth"
than the narrow gap it closes (only non-JS clients ever see the English
default before correction; real browsers and Googlebot both run the
script). Left as the deliberate trade-off it already was. Didn't add
`overflow-x-hidden` as a blanket safety net either — several pages rely on
`position: sticky` sidebars (About, Donate), and Safari/Firefox disable
sticky positioning for any descendant when an ancestor sets `overflow` on
either axis, so that "safety net" would quietly break real functionality
for a problem that hasn't actually surfaced.

## Home page visual redesign + UI/UX gap pass (2026-12-22)

Three follow-on rounds the same day as the polish audit above, moving from
"audit the whole site" to "redesign specific sections to match reference
images" to "find and fix whatever smaller UI/UX gaps remain."

**"Our Work" bento grid.** Rewrote `components/home/our-work.tsx`'s five
pillars from a plain grid into a bento layout on `lg`+: one featured tile
(first pillar, spans 2 cols × 2 rows) plus four compact tiles, each with a
lucide icon in a floating navy/gold badge overlapping the image/text seam.
Below `lg`, the bento grid is replaced by a horizontal scroll-snap slider
(same pattern already used for the social-media feed) showing all five
pillars as uniform cards — bento spanning doesn't collapse sensibly on a
single mobile column, so this avoids an oddly-ordered stack.

**"Our Journey" redesign.** Rewrote `components/home/journey.tsx` to match
a reference timeline-infographic layout: alternating left/right cards with
a floating year badge, a scroll-driven gold progress line drawn as an SVG
wavy path (`buildWavePath`, cubic-bezier S-curve) using
`useScroll`'s `scrollYProgress` to animate `pathLength`, and spring-pop-in
icon nodes per milestone. Also added, to match the reference exactly at
the user's request: a dark banner reusing the site's real `site.tagline`
("Restoring Hope, Building Lives") and a stats strip reusing the real
`stats` array from `content/site.ts` with animated `CountUp` numbers — both
intentionally real site content, not the reference image's own invented
numbers/slogan. The heading sits in a panel with the site's existing
`img.heroBg` photo behind it (reused, not fabricated) for the background
treatment the reference showed.

**UI/UX gap pass.** Audited the rest of the site for smaller, concrete
gaps (not new content/pages — matching the project's existing
never-invent-content rule):

- `not-found.tsx` and `[locale]/error.tsx` had `min-h-[70vh]` (same mobile
  address-bar jump as the earlier `Hero`/`PageHero` fix) and no entrance
  animation at all. Fixed to `min-h-[70dvh]` and wrapped in `<Reveal>`.
  (`global-error.tsx` deliberately left alone — it's the last-resort
  fallback for a root-layout crash, so it can't depend on Tailwind/CSS and
  keeps inline styles.)
- `components/home/donate-band.tsx`'s donation-tier shortcut links
  (₹500/₹1500/…) used a bare `<a href>` instead of `next/link`'s `<Link>`,
  causing a full page reload instead of client-side navigation on every
  click — a real smoothness regression on an otherwise SPA-like site.
  Swapped to `<Link>` and added a hover-lift to match the site's other
  card hovers. Grepped the rest of the codebase for the same pattern; the
  other four matches found were legitimately external/`tel:`/`mailto:`
  links, not bugs.
- `components/common/safe-image.tsx` (the shared image wrapper used
  everywhere) now fades in on load instead of popping in abruptly, via
  `next/image`'s `onLoad` plus an `imgRef.current?.complete` check in a
  mount effect — needed because the native `load` event doesn't re-fire
  for an image that's already cached by the time React hydrates and
  attaches the listener.
- `components/common/inquiry-form.tsx`'s submit button only swapped text
  to "Sending..." with no spinner; added the same `Loader2` spinner
  `donate-form.tsx` already used, for parity between the site's two forms.
- Added `src/app/[locale]/template.tsx` (Next's re-mount-on-navigation
  convention, unlike `layout.tsx`) so every page-to-page navigation gets a
  soft fade+slide-up instead of an instant cut; respects
  `useReducedMotion()`. Navbar/Footer live in the layout above this, so
  they don't flicker on navigation.
- Spot-checked `button.tsx`, `donate-form.tsx`, `sticky-donate-bar.tsx`,
  `back-to-top-button.tsx` and `whatsapp-button.tsx` — all already had
  press/hover micro-interactions, reduced-motion handling and (where
  relevant) safe-area-inset padding from earlier rounds; no changes
  needed.
- [x] `tsc --noEmit`, `eslint .` and `next build` all clean after every
      change in this round; spot-checked `/en`, `/en/about`, `/en/contact`
      and `/en/donate` against the running dev server.

## Pillar pages built out one at a time, as real content allows (2026-12-22)

Requested per-pillar: "add whatever sections are missing from the
[pillar] page, professional level." Every `/our-work/[slug]` pillar page
started as a bare `ComingSoonPage` stub (hero + a "coming soon" badge +
`DonateBand`), deliberately `robots: noindex`'d because no real programme
content existed yet. Rather than building out all five pillars at once with
whatever thin material each has, each is upgraded only when it's actually
asked for and has enough real source material in `content/site.ts` to
support a genuine page — built from real content only, never invented
programme details, beneficiary counts or testimonials. A `FULL_PAGE_SLUGS`
map in `our-work/[slug]/page.tsx` dispatches to each pillar's own detail
component; any slug not in that map still falls through to the generic
`ComingSoonPage` stub. Each upgraded pillar also has its
`generateMetadata`'s `robots: noindex` dropped, breadcrumb/WebPage JSON-LD
added, and its path added to `sitemap.ts`; the rest stay excluded and
noindex'd. Every new string gets matching Tamil copy in `content/site.ta.ts`
(this is a bilingual EN/TA site).

**Children & Education** (`components/our-work/children-education-detail.tsx`)
— the richest of the five: its `pillars` summary/tags, plus the home page's
`featuredStory` (literally about the Pulicat colony's planned free tuition
centre for children) and a dated `news` item (`vbs-2023`) with a real
photo.

- "How we support children's education" — three cards (Vacation Bible
  School, Literacy support, Free tuition centre (planned)) from the
  pillar's existing `tags`/`summary`.
- "From the field" — reuses the home page's `<FeaturedStory>` component
  as-is, since that story is directly about this pillar.
- A VBS 2023 news spotlight — the one `news` entry about children's
  education, with its real photo, linking through to `/media`.
- A sponsorship CTA band — "Sponsor a child's education" → `/get-involved`.

**Livelihood & Farming** (`components/our-work/livelihood-farming-detail.tsx`)
— narrower, because this pillar has no `featuredStory`/`news` tie-in yet,
only its own summary/tags for the Healthy Wealthy Project; the page
deliberately doesn't include a "from the field" section to match, rather
than inventing one.

- "How the Healthy Wealthy Project builds livelihoods" — three cards
  (Organic farming, Self-employment, Cooperative marketing) from the
  pillar's existing `tags`/`summary`.
- A partnership CTA band — "Partner with the Healthy Wealthy Project" →
  `/get-involved`.

**Tribal & Coastal Communities** (`components/our-work/tribal-coastal-detail.tsx`)
— its own summary/tags, plus the home page's `featuredStory` again: that
story is about the Irula Scheduled Tribe's Pulicat/Lighthouse Kuppam
colony, which this pillar's summary names directly (more directly, in
fact, than Children & Education's use of the same story) — a legitimate
second reuse of the same real content, not a duplicate fabrication.

- "Standing with tribal and coastal communities" — three cards (Gudalur
  tribals, Irula rights, Pulicat fishermen) from the pillar's existing
  `tags`/`summary`.
- "From the field" — reuses `<FeaturedStory>` again, same as Children &
  Education.
- A CTA band — "Stand with tribal and coastal communities" →
  `/get-involved`.

**Community Care & Relief** (`components/our-work/community-care-relief-detail.tsx`)
— its own summary/tags, plus the real `news` item `christmas-2026`, which
is directly about this pillar's "Christmas fellowship ... in Katpadi" tag.
No `featuredStory` reuse here — that story is about Pulicat's Irula colony
and genuinely doesn't relate to the Blind Fellowship/Covid relief/widows
& orphans this pillar covers, so (unlike Tribal & Coastal Communities) it
isn't stretched to fit.

- "How we care for the most vulnerable" — three cards (Blind Fellowship,
  Covid Relief, Widows & Orphans) from the pillar's existing
  `tags`/`summary`.
- A Christmas 2026 news spotlight — the one `news` entry tied to this
  pillar, with its real photo, linking through to `/media`.
- A CTA band — "Help us care for the most vulnerable" → `/get-involved`.

**Environment** (`components/our-work/environment-detail.tsx`) — narrower,
like Livelihood & Farming: only its own summary/tags for the tree
plantation programme, no featuredStory/news tie-in, so no "from the field"
section.

- "Growing a greener future for tribal landscapes" — three cards (Tree
  Plantation, Forest Regeneration, Forest Conservation) from the pillar's
  existing `tags`/`summary`.
- A CTA band — "Partner with our tree plantation programme" →
  `/get-involved`.

All five `/our-work/[slug]` pillars now have a full real page; the generic
`ComingSoonPage` stub stays in `WorkPillarPage` only as the fallback for
any pillar added to `content/site.ts` later, until it gets its own detail
component. `sitemap.ts` now lists all five pillar paths.

- [x] `tsc --noEmit`, `eslint .` and `next build` all clean after each
      pillar; verified against the running dev server in both `en` and
      `ta` for every pillar, and confirmed `/our-work` and `/sitemap.xml`
      list all five once the last one landed.

## Stories page: wired to the real backend, not another stub (2026-12-22)

Asked for a professional UI design for `/stories`, referencing Mobbin. No
browser/login tool is available in this environment to actually open
Mobbin, so (confirmed with the user) the page was designed directly from
well-established stories/blog-listing conventions instead — a featured
spotlight plus a card grid — matching this site's existing design system,
rather than inventing content to fill it.

The bigger finding: `/stories` was a hardcoded `ComingSoonPage` stub, but
the backend already has a complete, working Story model and a live public
API (`GET /api/v1/stories`, `GET /api/v1/stories/:slug`) behind the
existing admin Stories CRUD — it just wasn't wired to the public site at
all. Confirmed with the user and rebuilt the page against that real API
instead of restyling the placeholder:

- `lib/stories.ts` — `getStories()`/`getStoryBySlug()`, same defensive
  fetch pattern as `lib/social-feed.ts` (ISR `revalidate: 60`, tag
  `"stories"`, empty/`null` fallback on any failure — an empty list before
  anything is published is a legitimate state, not an error to paper over).
- `/stories` (`app/[locale]/stories/page.tsx`) — if zero stories are
  published, falls back to the exact same `ComingSoonPage` as before
  (unchanged, still `noindex`). Once at least one story is published: a
  featured spotlight (the `featured: true` story, or the first one) plus a
  responsive grid of the rest via a new `StoryCard` component
  (`components/stories/story-card.tsx` — image, location pill, published
  date, excerpt, links to the detail page), breadcrumb/WebPage JSON-LD, and
  `robots: noindex` dropped — exactly the same real-content-gated pattern
  used for the `/our-work/[slug]` pillar pages.
- `/stories/[slug]` (`app/[locale]/stories/[slug]/page.tsx`) — new detail
  page: hero image + title + location/date, the story's real `body` text
  (plain paragraphs split on newlines — the admin form is a plain textarea,
  not markdown/HTML, so this is rendered as text, never
  `dangerouslySetInnerHTML`), an image gallery for any additional `images`,
  and a link back to `/stories`. No `generateStaticParams` — stories are
  fully dynamic DB content, rendered on demand and cached via the same ISR
  tag, the same approach a CMS-backed blog post route would use.
- `sitemap.ts` now fetches `getStories()` too: `/stories` and each
  `/stories/[slug]` are listed only once a story is actually published,
  same noindex-until-real-content logic as the pillar pages.
- Admin publish → public page sync: added `/api/revalidate-stories` (admin-
  gated, mirrors the existing `/api/revalidate-settings`), and wired it
  into the story form's save and the shared `DeleteButton` (for the
  `stories` resource only) so a publish/edit/delete in admin clears the
  60s ISR cache immediately instead of waiting up to a minute.
- **Known limitation, disclosed rather than worked around:** the `Story`
  model has no locale field — a story shows the same language text on both
  `/en/stories/...` and `/ta/stories/...`. Translating admin-authored story
  content would mean inventing a translation of someone else's words
  without their review, which the project's content rules don't allow; a
  real fix would need either a translation workflow added to the admin
  form or a second `locale` field on the model — out of scope here, and
  flagged rather than silently left for later.
- [x] `tsc --noEmit`, `eslint .` and `next build` all clean. Verified the
      empty-state path for real (API unreachable in this environment, so
      the real fallback path is exercised, not simulated): `/stories`
      correctly falls back to the stub with `noindex`, and a detail-page
      slug 404s. Verified the populated path for real too, by temporarily
      swapping `getStories()`/`getStoryBySlug()` for in-memory mock data,
      confirming the featured spotlight, card grid, detail page and
      `sitemap.xml` all rendered the mock content and dropped `noindex`
      correctly, then reverting that temporary edit and re-running
      `tsc`/`eslint`/`next build` clean before calling it done.

## Fixed: every admin page crashed, not just the dashboard, when the API server was down (2026-12-22)

The 2026-12-21 fix above only made `getAdminSession()` fail soft. The actual
data-fetching helpers in `lib/admin-session.ts` — `adminFetch`/`adminJson` —
never got the same treatment, so any admin Server Component that called
`adminJson` directly still crashed with an uncaught `TypeError: fetch failed`
(an `AggregateError` of `ECONNREFUSED` on `::1:4000`/`127.0.0.1:4000`)
whenever the Express API was unreachable. Reported by the user via a
screenshot of the Next.js dev error overlay on the dashboard; reproduced for
real with `curl http://localhost:3000/admin` — the redirect response's RSC
payload contained the crashed `AdminDashboardPage` segment with the exact
stack trace (`adminJson` → `Function.all` → `AdminDashboardPage`).

- Found seven admin pages calling `adminJson` directly, unguarded: the
  dashboard, `inquiries`, `news`, `news/[id]`, `settings`, `stories`,
  `stories/[id]`.
- Added `adminJsonSafe<T>()` to `lib/admin-session.ts` — wraps `adminJson` in
  try/catch, returns `null` on any failure. `adminJson` itself is unchanged
  and still throws: form submits and deletes (`story-form.tsx`,
  `news-form.tsx`, `site-settings-form.tsx`, `delete-button.tsx`) need a
  real save/delete failure to surface, not be silently swallowed.
- Added `components/admin/api-unavailable-notice.tsx`, a small amber banner
  ("Couldn't reach the API server..."), shown in place of the normal content
  on any of those seven pages when `adminJsonSafe` returns `null`.
- The dashboard keeps rendering its two count cards with `—` instead of a
  number when a fetch fails, alongside the notice, rather than hiding them.
- The two `[id]` edit pages (`stories/[id]`, `news/[id]`) fetch the whole
  list and find the item by id (there's no single-item admin GET route), so
  "API unreachable" and "record doesn't exist" had to be told apart
  carefully: the notice renders only when the list fetch itself failed;
  `notFound()` still fires, as before, only once the list came back fine and
  the id genuinely isn't in it.
- [x] `tsc --noEmit`, `eslint .` and `next build` all clean. Verified live
      against the real (currently unreachable) API with the API server down:
      all seven pages — `/admin`, `/admin/inquiries`, `/admin/news`,
      `/admin/news/[id]`, `/admin/settings`, `/admin/stories`,
      `/admin/stories/[id]` — now return their normal redirect with the
      notice embedded in the payload, with zero `TypeError`/`fetch failed`
      matches in any response (the dashboard's response had contained one
      before this fix, confirmed during diagnosis — so this is a real
      before/after, not just a clean test on an already-working page).

## Fixed: broken image for the Community Care & Relief pillar (2026-12-26)

User asked generally to find and fix whatever issues exist on the site, so
ran a sweep: `tsc`/`eslint`/`next build` on both apps (all clean), curled
every public route in both locales plus `/admin`, `/sitemap.xml`,
`/robots.txt`, `/manifest.webmanifest` for non-200s (none), checked every
internal `href`/`localeHref` target resolves to a real route (all do), and
checked every external resource the site references is reachable.

That last check found a real, live bug: all site photos are hotlinked
straight from the trust's old WordPress site (`content/site.ts`'s `img`
object, `OLD_SITE = "https://jothiprakashministries.in/wp-content/uploads"`
— a deliberate, already-documented stand-in until the trust supplies real
photos). One of those URLs, used for the Community Care & Relief pillar
card and detail-page hero (`/our-work/community-care-relief`, the `/our-work`
grid, and `/get-involved`), was 404ing:
`/2021/04/PRAYER-CAMP-1-1.jpg`. `SafeImage` already masks this gracefully
with a branded placeholder instead of a broken-image icon, so nothing
crashed — but that pillar was silently showing a generic placeholder
instead of its real photo. Tried filename variants against the old site and
found the real file one dash short: `/2021/04/PRAYER-CAMP-1.jpg` (verified
200 and a genuine JPEG, not a redirect-to-homepage). Fixed in both
`content/site.ts` and its Tamil mirror `content/site.ta.ts` (the `img`
object is duplicated between them, not shared, so both needed the same fix).

- [x] `tsc --noEmit`, `eslint .`, `next build` clean on both apps. Verified
      live via curl that both the `/our-work` grid card and the
      `/our-work/community-care-relief` detail page now reference the
      corrected, 200-OK filename.

## Added real photos for the Journey timeline's three blank milestones (2026-12-26)

Follow-up ask: wherever the site has no photo, pull one in from the old
site (`jothiprakashministries.in`). The home page's "Journey" timeline
(`components/home/journey.tsx`) only ever showed a photo for its first
milestone (1981, the founder's own portrait) — the other three (1996, 1997,
"Today") were a deliberate blank placeholder, because no photo on the old
site is dated to a specific year and a mismatched one risked implying false
precision.

Explored the old site properly before picking anything: pulled its
`wp-sitemap.xml` to find its real pages and photo galleries (not guessed
URLs), then opened the galleries and read the actual photos rather than
trusting filenames —

- Checked a `graduation` gallery that sounded promising: both photos turned
  out to be a named individual's personal degree certificate and a personal
  graduation-day photo with her mother. Skipped it — a private individual's
  certificate isn't something to republish on an unrelated nonprofit's site.
- Checked the dated "thinakathir-varalaru-sep-14-issue" scan hoping it was
  the Thinakathir press coverage the `news` item already describes: it's a
  genuine, dated newspaper (confirmed by viewing all 4 pages), but it's an
  unrelated general Tamil Nadu news edition — no mention of Rehoboth Trust,
  Jothiprakash, or tribal welfare anywhere in it. Using it would have
  misrepresented unrelated content as the trust's own press coverage, so
  that one `news` item's image is still intentionally left unset (see the
  comment now in `content/site.ts` explaining why).
- Found and verified three genuinely fitting, real photos instead, each
  viewed before use, not just filename-matched: a founder-in-rural-terrain
  photo (Nilgiris/Gudalur hill country) for the 1996 milestone, a photo of
  the founder handing aid to an elderly woman for the 1997 "founded to help
  the poorest" milestone, and a REAP Ministries community group photo
  (women and children under a banner) for "Today."

None of these three claim to literally be *from* 1996/1997 — same as every
other photo already reused on this site, they're illustrative of what the
milestone describes, not a dated record of it. Added as a plain `image`
field on each `journey` array entry in both `content/site.ts` and its Tamil
mirror `content/site.ta.ts` (previously the array had no `image` field at
all; `journey.tsx` computed it with a ternary that only ever supplied the
founder portrait). `journey.tsx` now just reads `entry.image`.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live via curl
      that all three new image URLs render on the home page's Journey
      section in both `/en` and `/ta`.

## Replaced the stock placeholder logo with the trust's real one (2026-12-26)

User pasted the trust's actual logo (a gold sunrise/dove/hands emblem in a
circle, with a "REHOBOTH TRUST — Restoring Hope, Building Lives" wordmark,
on a transparent background) and asked to use it site-wide. Every brand
asset until now (`public/brand/logo-mark.png`, `logo-full.png`,
`logo-square-512.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`) was
a generic stock-style cross/hands/open-Bible icon with a world-map
background — a placeholder standing in for the real logo, which hadn't
been supplied before.

The pasted PNG looked badly artifacted at a glance (blotchy red/yellow/green
fringing around every edge) — checked before trusting that impression:
cropped and viewed several regions at native resolution (no resampling),
and the source art is actually clean; the blotchiness was purely a
downscaling artifact of viewing the full 1312×1199 image shrunk to fit a
chat preview, not a flaw in the file. Confirmed via Python/Pillow that the
image has real alpha transparency (not a black background), so it was safe
to recolor/recomposite freely.

Rebuilt every brand asset from this one source image rather than just
dropping it in as-is, since the different use sites need different crops
and backgrounds:

- Cropped the emblem (the circular sun/dove/hands mark, no text) from its
  alpha bounding box, found by detecting the gap in row-coverage between it
  and the wordmark below.
- `logo-mark.png`, `logo-square-512.png`, `apple-icon.png`, `favicon.ico`:
  all follow the old assets' own convention of an opaque navy-950 (`#060e20`)
  square badge with the gold emblem centered — confirmed by checking the
  old files, none of them were actually transparent despite the new source
  being transparent, so matched that rather than introducing transparency
  these call sites never expected. Regenerated `favicon.ico` as a proper
  multi-size icon (16/32/48, it only had a single 16×16 frame before).
- `logo-full.png` (emblem + wordmark + tagline, also composited on navy —
  currently unused in code, kept for parity/future use).
- Updated the two `next/image` call sites that render `logo-mark.png`
  (`components/common/logo.tsx`, the navbar; `components/providers/
  loading-screen.tsx`, the splash screen) to pass a square `height` hint
  instead of the old asset's non-square one, matching the new file's actual
  1:1 aspect ratio.
- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live via curl
      that the dev server serves the new file bytes at `/brand/logo-mark.png`,
      `/brand/logo-square-512.png`, `/favicon.ico`, `/apple-icon.png`, and
      that the homepage's rendered HTML and `/manifest.webmanifest` both
      reference them correctly.

## Logo swap, part 2: cache-busting so it actually shows up (2026-12-26)

User reported the navbar still showed the old stock logo after the swap
above — a screenshot, zoomed in, confirmed it. The server was already
correct (re-verified via curl: fresh bytes, correct `Last-Modified`), and
there's only one `logo-mark.png` in the whole repo, so this wasn't a missed
file — it was the browser caching the old bytes against the same,
unchanged `/brand/logo-mark.png` URL. `favicon.ico`/`apple-icon.png` were
already safe from this (Next's file-convention icons auto-append a
content-hash query string, confirmed by checking the rendered `<head>`),
but the three places that reference `/brand/logo-mark.png` and
`/brand/logo-square-512.png` directly by a fixed path had no such
protection.

Added `lib/brand.ts`, a one-line `brandAsset(path)` helper that appends a
`?v=<date>` query string (bump the constant whenever one of these files is
replaced again), and used it everywhere these two files are referenced:
the navbar/footer `Logo` component, the loading-screen splash image, the
root layout's OpenGraph/Twitter images, `manifest.ts`'s icon entry, and the
homepage's Organization JSON-LD `logo` field. This guarantees every
browser that cached the old logo under the un-versioned URL fetches fresh
bytes under the new, different URL — not just for this one test session,
but for anyone who'd visited the site before this change.

Next.js 16's `next/image` rejects a local `src` query string unless it's
explicitly allowlisted (`images.localPatterns`) — a build with the
`brandAsset()` change failed until `/brand/**` was added to that list in
`next.config.ts`, with a comment explaining why it's there.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean (the build failure from
      the missing `localPatterns` entry was caught and fixed before calling
      this done, not left for the next build to discover). Verified live via
      curl that the rendered HTML, `/manifest.webmanifest` and the
      `/_next/image` optimizer endpoint all now use/serve the versioned
      URL, and that its bytes match the new logo exactly.

## Fixed: home page hero text overlapping the fixed navbar on mobile (2026-12-26)

On short/narrow mobile viewports, the home page's full-screen `Hero`
(`components/home/hero.tsx`) rendered its content block (eyebrow pill, 4-line
English headline, paragraph, CTA buttons) bottom-anchored inside a
`min-h-dvh` section with no top padding. The fixed, overlaid `Navbar`
(`position: fixed`, transparent until scrolled) doesn't reserve its own space
in normal flow, so on a compact viewport the content block's height could
reach high enough to render behind/under the navbar — exactly what the
reported screenshot showed with the "Serving Tamil Nadu since 1996" eyebrow.

`components/common/page-hero.tsx` (used by every other page) already solves
this with `pt-28 sm:pt-32` on its root section, with a comment noting the
home page keeps its own separate `Hero`. That separate component just never
got the equivalent padding.

Fix: added the same `pt-28 sm:pt-32` to `Hero`'s root section, and shrank the
content block's footprint on mobile only — `pb-20` → `pb-16` on the content
wrapper, and `mt-6`/`mt-8` → `mt-4 sm:mt-6` / `mt-6 sm:mt-8` on the headline,
subheadline and button row — so the stacked content has more headroom on
exactly the viewports where it was clipping.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live via curl
      that the rendered `/en` and `/ta` homepage HTML contains the new
      `pt-28 sm:pt-32`, `pb-16 sm:pb-24 lg:pb-28`, and responsive margin
      classes on the section, headline, subheadline and button row.

## Home page banner slider, dynamic from the admin panel (2026-12-26)

The home page `Hero` is now a slider instead of one static full-bleed
banner — admin-managed, not hardcoded.

- **Backend**: new `Banner` model (`server/src/models/banner.model.ts`:
  `image`, `eyebrow?`, `title`, `subtitle?`, `ctaLabel?`, `ctaHref?`,
  `order`, `active`), with the same public-GET / admin-CRUD route shape as
  `news` and `stories` (`GET /banners`, `GET /banners/admin/all`,
  `POST /banners/admin`, `PATCH /banners/admin/:id`,
  `DELETE /banners/admin/:id`).
- **Seeded on first use, not left blank**: same pattern as
  `site-settings`' "create defaults if none exist" — the first
  `GET /banners` (public or admin) seeds 6 slides from
  `server/src/config/banner-defaults.ts` if the collection is empty. Every
  image and line of text there is pulled from what's already real on the
  site (the hero's own image/headline, plus all 5 pillars' real photos,
  titles and summaries from `client/src/content/site.ts`) — nothing
  invented, so the slider launches already populated instead of empty.
  This only ever runs once; an admin can edit, reorder or delete any of
  the seeded slides afterwards exactly like a hand-created one.
- **Admin panel**: new "Home Banners" section (`/admin/banners`, list +
  new + edit, `components/admin/banner-form.tsx`) — same list/form/delete
  pattern as News and Stories, plus a dashboard card. Deleting or saving a
  banner clears the slider's 60s ISR cache immediately via a new
  `/api/revalidate-banners` route (same pattern as stories).
- **Home page**: `Hero` (`client/src/components/home/hero.tsx`) now takes
  a `banners` prop (fetched server-side in `[locale]/page.tsx` via the new
  `lib/banners.ts`) and renders it as a crossfading slider — autoplay every
  7s (paused if the slide count is 1, and never auto-advances under
  `prefers-reduced-motion`), with previous/next arrows and dot indicators.

### Follow-up: the fallback was a single static image, not a slider (2026-12-26)

With the API unreachable (no `.env`/Mongo in this environment — see below),
`banners` is always `[]`, and the fallback used to be one static slide —
so the "slider" only ever showed a single fixed image, no dots, no
cycling, which is what the user then reported. Replaced that one-slide
fallback with a real 6-slide fallback (`fallbackSlides` in `hero.tsx`),
built the same way the server's seed data is: the hero's own photo, plus
all 5 pillars' real photos/titles/summaries already in
`content/site.ts`/`site.ta.ts` (via `getDictionary(locale)`, so it's
correctly bilingual too) — nothing invented, and no server/API dependency
at all. The home page now always behaves like a real slider, with the
same content the backend will eventually seed, whether or not the admin
API is reachable.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live: with
      the API still down, curled `/en` and `/ta` and confirmed the hero
      section renders all 6 dot indicators and both arrow buttons (so all
      6 slides are wired up), while the server-rendered image is correctly
      just the first slide (`IMG_2903-1.jpg`) — the rest only appear after
      client-side hydration takes over the autoplay/dot/arrow cycling,
      which a static curl can't observe directly but the wiring confirms.

### Follow-up: every slide now shows the same two buttons (2026-12-26)

The pillar fallback slides used their own `ctaLabel` ("See our work") as
the slider's *primary* button, which collided with the secondary button
— always "See our work" too — so slides 2–6 showed two identically-worded
buttons instead of a clean pair. The user pointed at slide 1 (which shows
"Donate Now" + "See our work") and asked for that same pair on every
slide. Removed the per-slide CTA customization entirely — `Hero` now
always renders a fixed "Donate Now" → `/donate` and "See our work" →
`/our-work` pair regardless of which slide is showing — and dropped the
now-unused `ctaLabel`/`ctaHref` fields from the `Banner` model,
validation, defaults, admin form and both client/server banner types, so
there's no dangling unused field in the admin panel either.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean on both `client/` and
      `server/`. Verified live via curl that the hero section's
      server-rendered slide has exactly one "Donate Now" and one "See our
      work" button — and since the pair is now fixed rather than slide-
      dependent, every slide the carousel cycles to shows the same two.

### Follow-up: navbar text unreadable on bright slides (2026-12-26)

The user sent a screenshot of the "Livelihood & Farming" slide (an
overcast sky, bright foliage) where the nav links ("Home", "About", "Our
Work"…) were nearly invisible against the image — the transparent navbar
uses light/cream text, and `Hero`'s content gradient fades to fully
transparent at the very top by design (so the bottom text block has
strong contrast without darkening a vivid photo's upper portion). With a
single static hero image this never came up; with the slider now cycling
through several real photos of varying brightness, some have a bright top
and nothing was protecting the navbar there.

Fixed by adding a second, independent scrim — a short
`bg-gradient-to-b from-navy-950/70 to-transparent` band (`h-32 sm:h-40`,
pinned to the top) layered under the navbar, separate from the existing
bottom-up content gradient. This guarantees a consistent dark band behind
the nav on every slide regardless of how bright that slide's image is, so
nav text stays legible site-wide on the home page, not just text sized
well on the one photo that happened to be dark at the top before.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live via
      curl that the new scrim class renders on both `/en` and `/ta`.

## Phone number: country code + required, on Donate and Contact (2026-12-26)

Both the donation form (`donate-form.tsx`) and the shared inquiry form
(`inquiry-form.tsx`, used by Contact and Get Involved) previously had an
optional, bare phone input. Added a country-code selector in front of it
— a short, practical list in `client/src/lib/country-codes.ts` (India,
USA/Canada, UK, UAE, Saudi Arabia, Qatar, Singapore, Australia), not every
country, just the ones likely to actually show up for an India-based
trust that also hears from NRI donors/volunteers — defaulting to India
(`+91`). The phone field itself is now required, validated as 6–15 digits
(`donateForm.errors.phoneRequired` / `phoneInvalid` in both locales). On
submit, the two fields are combined into a single `+<code><digits>`
string before being sent to the existing API `phone`/`donorPhone` field,
so the backend shape didn't need to change — it's also what's sent to
Razorpay's `prefill.contact`.

Made required on the server to match: `inquiry.schema.ts`'s `phone` and
`donation.schema.ts`'s `donorPhone` dropped `.optional()`, and the
corresponding Mongoose models (`inquiry.model.ts`, `donation.model.ts`)
now mark the field `required: true` too, so the constraint holds at the
DB layer as well as the request-validation layer.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean on both `client/` and
      `server/`. Verified live via curl on `/en/donate`, `/en/contact`,
      `/ta/donate`, `/ta/contact` and `/en/get-involved` (shares
      `InquiryForm`) that the country-code select (defaulting to India)
      and the now-required "Phone" label (no more "(optional)") all
      render correctly in both locales.

### Follow-up: flags added to the country-code options (2026-12-26)

Added a flag emoji to each entry in `country-codes.ts` (🇮🇳 India, 🇺🇸
USA/Canada, 🇬🇧 UK, 🇦🇪 UAE, 🇸🇦 Saudi Arabia, 🇶🇦 Qatar, 🇸🇬 Singapore,
🇦🇺 Australia), shown next to the dial code in both forms' dropdown
options (the selected flag then shows in the trigger too, since Radix's
`SelectValue` mirrors the chosen `SelectItem`'s children automatically —
no extra wiring needed). Widened both triggers from `w-24` to `w-28` to
fit the flag comfortably.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Radix's dropdown
      options render in a portal mounted only client-side (same as the
      pre-existing "I am interested in" type picker on the contact form),
      so a curl of the server-rendered HTML can't show them directly —
      verified instead by grepping the compiled client bundle
      (`.next/static/chunks/*.js`) and confirming every flag emoji is
      present intact, not stripped or mangled by the bundler.

### Follow-up: emoji flags replaced with real flag images (2026-12-26)

Flag emoji don't render as actual flags on Windows (Segoe UI Emoji shows
the two-letter country code as plain text instead of a flag glyph) — the
user is on Windows, so the flags from the previous change were showing as
text, not flags. Replaced the emoji with real flag images from
[flagcdn.com](https://flagcdn.com) (a free, public, no-API-key flag CDN),
via `next/image` with `unoptimized` (these are already-tiny 16×12 SVGs —
not worth proxying through Next's image optimizer, and `unoptimized`
avoids needing to enable `dangerouslyAllowSVG` for SVG passthrough).
`country-codes.ts` now stores each entry's ISO 3166-1 alpha-2 code
(`in`, `us`, `gb`, …) instead of an emoji, plus a `flagImageUrl(iso)`
helper. Added `flagcdn.com` to `next.config.ts`'s `images.remotePatterns`
for consistency, even though `unoptimized` bypasses that check for this
specific use.

- [x] `tsc --noEmit`, `eslint .` (including the `@next/next/no-img-element`
      rule, which a plain `<img>` would have tripped — using `next/image`
      instead keeps it clean), `next build` all clean. Verified live that
      all 8 flag URLs (`https://flagcdn.com/{iso}.svg`) return 200, and
      that `flagcdn.com` appears in the compiled client bundle.

### Follow-up: phone field looked cramped on the Contact page (2026-12-26)

The Phone field sits in a `grid sm:grid-cols-2` row shared with an
Organisation field — but Organisation only renders on Get Involved
(`typeOptions` given), not on Contact (`fixedType="contact"`). On
Contact, that left Phone confined to the grid's first column with the
second sitting empty, so the country-code select + phone input (already
`flex-1`) had only half the card's width to work with instead of the
full width Full name/Email get above it — exactly the cramped layout in
the user's screenshot.

Fixed in `inquiry-form.tsx`: the Phone field's wrapper now gets
`sm:col-span-2` whenever `typeOptions` isn't given (Contact), so it
spans the full row and matches the width of the fields above it, while
Get Involved (which does have Organisation) keeps the original
side-by-side two-column layout unchanged.

- [x] `tsc --noEmit`, `eslint .`, `next build` clean. Verified live via
      curl that `/en/contact`'s Phone field wrapper has `sm:col-span-2`
      while `/en/get-involved`'s does not (Organisation still sits beside
      it there).

- [x] `tsc --noEmit`, `eslint .`, `next build` clean on both `client/` and
      `server/`. Could not exercise the live DB seed/CRUD round-trip in
      this environment — there's no `.env` with Mongo credentials
      configured here (same gap as the earlier admin-crash-fix work), so
      the API server can't actually run locally. Everything that doesn't
      need a live API — types, routing, the production build, and the
      Hero fallback path — is verified; the live seeding/admin-save path
      follows the exact same model/controller/route/form pattern as News
      and Stories, which already work against the real database.

## Status: Phase 1 complete (client)

- [x] Monorepo scaffold (npm workspaces), strict TypeScript in both apps.
- [x] Design system: navy / gold / cream brand palette as Tailwind v4 tokens
      (`client/src/app/globals.css`), matched to the official Rehoboth Trust
      business card, with light/dark theme variables.
- [x] Self-hosted fonts via `@fontsource` (no Google Fonts network call):
      Plus Jakarta Sans Variable (body), Montserrat Variable (headings,
      matching the card's bold sans wordmark), Noto Sans Tamil (reserved for
      bilingual content).
- [x] Dark mode: `.dark` class on `<html>`, no-flash inline script
      (`ThemeScript`) reading `localStorage`/`prefers-color-scheme` before
      hydration, plus a `ThemeToggle` button.
- [x] shadcn/ui initialised with the **Radix** primitive base (not the
      default `base-ui` style), components under `client/src/components/ui`.
- [x] All site content consolidated into one typed file,
      `client/src/content/site.ts` — see "Where content lives" below.
- [x] Reusable building blocks: `Section` / `SectionHeading` (with
      `aria-labelledby` wiring), `ButtonLink`, `Container`, `Logo`,
      `SafeImage` (graceful fallback to `PhotoPlaceholder` on image load
      error), `SocialIcons`, motion primitives (`Reveal`, `Stagger`,
      `StaggerItem`, `CountUp`, `Parallax` — all respect
      `prefers-reduced-motion`).
- [x] Layout: fixed `Navbar` (transparent over the hero, solid on scroll;
      desktop dropdown + mobile drawer via Radix `Sheet`/`NavigationMenu`),
      `Footer` with semantic `<address>`, mobile-only sticky Donate bar,
      skip-to-content link, custom `not-found.tsx`.
- [x] Home page, in spec order: Hero → Who we are → Impact stats → Our work
      (bento grid) → Featured story → Trust strip → Journey timeline → News
      → Donate band. Content and stats are sourced only from the content
      inventory brief and the official brand card — nothing invented.
- [x] SEO: Metadata API (title template, OpenGraph, Twitter card, canonical,
      keywords, light/dark `themeColor`), `robots.ts`, `sitemap.ts`, `NGO` /
      `DonateAction` JSON-LD on the home page.
- [x] Accessibility: one `h1` per page, `aria-labelledby` on every section,
      visible gold focus ring, `sr-only` headings where there's no visible
      one, "(opens in a new tab)" text on external links, `:lang(ta)`
      line-height rule for Tamil text.
- [x] Stub pages (`ComingSoonPage`) for every remaining nav/footer
      destination (`/about`, `/our-work`, `/our-work/[slug]`, `/stories`,
      `/media`, `/transparency`, `/get-involved`, `/contact`, `/donate`,
      legal pages) so nothing 404s while later phases fill them in.
- [x] Express skeleton: Helmet, CORS (allow-list parsed from
      `CLIENT_ORIGIN`), a 1 MB JSON body limit, pino request logging, and a
      `GET /api/v1/health` route. MongoDB models and JWT admin auth were
      added in Phase 2 — see above.

Verified locally: `tsc --noEmit` (client + server, 0 errors), `eslint .`
(client + server, 0 errors), `next build` (all 22 routes incl.
`/robots.txt` and `/sitemap.xml`, 0 errors), and live dev-server checks —
home page content, dark-mode script, JSON-LD, skip link, custom 404,
`/robots.txt`, `/sitemap.xml`, and `/api/v1/health` all responding
correctly.

## Where content lives

Most of the site's real-world text, number and (temporary) image URL
content lives in **one file**, `client/src/content/site.ts` (mirrored for
Tamil by `site.ta.ts`). It exports `site`, `founder`, `contact`, `pillars`,
`pillarLinks`, `nav`, `footerNav`, `hero`, `img`, `stats`, `featuredStory`,
`trustStrip`, `journey`, `news`, `donateVerse` and `donateTiers`. Anything
the content inventory or brand card didn't specify is marked `[TODO: ...]`
inline in that file and listed again below — nothing on the site is
invented.

As of the "Dynamic admin panel" round above, `site`'s identity fields
(name/taglines/verse/description), `founder`, `contact` and `social` are
no longer the live source of truth for the public site — they're now the
**fallback defaults** `lib/site-settings.ts` uses if the API is
unreachable, and the seed data `config/site-settings-defaults.ts` mirrors
on the server. The live values (editable at `/admin/settings`) are in
MongoDB. Everything else listed above is still static and code-only.

## Image assets

No ministry photography was supplied as image files. Where the content
inventory gave a specific old-site filename (e.g. VBS photos, fishermen
community, tree plantation, founder and ministry photos, the Udyam
certificate, the Christmas 2026 banner), `client/src/content/site.ts`
points at that **real, best-effort URL** on `jothiprakashministries.in`.
Every image is rendered through `SafeImage`
(`client/src/components/common/safe-image.tsx`), which falls back to a
labelled gradient `PhotoPlaceholder` if the URL 404s or fails to load — so
the site never silently shows a broken image, but does show a real photo
wherever one is confidently known. Categories with no known filename
(general photos, organic farming training, newspaper clippings, blind
fellowship, credential scans) intentionally stay as placeholders rather
than guessing a URL.

Two real brand assets were supplied: the official Rehoboth Trust business
card (navy/gold, cross-and-hands-and-book logo, founder photo, taglines) and
the official logo artwork (`client/public/brand/logo-full.png`, as
supplied — navy background, gold cross/rays/hands/open-book mark, the
"REHOBOTH TRUST" wordmark and tagline baked in). Its **colour palette and
heading font** are baked into the design system. The `Logo` component
(`client/src/components/common/logo.tsx`) uses a cropped icon-only badge of
that artwork (`logo-mark.png`, the navy background kept as a small rounded
tile — the source has no transparent version) next to the site's own
`{site.shortName}` text; the full artwork also generates the favicon,
apple touch icon, and OpenGraph/Twitter share image
(`logo-square-512.png`). The **founder photo** was not supplied as a file,
so the home page's founder section still uses `SafeImage`'s placeholder
fallback.

`lucide-react` no longer ships trademarked brand glyphs (Facebook,
Instagram, YouTube), so `SocialIcons` renders a generic globe icon for every
link regardless of platform.

## Placeholders / TODOs to resolve before launch

Search the codebase for `TODO` to find every instance (mostly in
`client/src/content/site.ts`).

- [ ] Production domain for `site.url` (currently `rehobothtrust.org`)
- [x] ~~Official contact email~~ — confirmed via the brand card
      (`jothiprakashdps@gmail.com`)
- [ ] WhatsApp number for click-to-chat
- [ ] Confirm whether the old ministry site's "Erumaivattipalayam" address
      is a separate registered office or the same locality as the brand
      card's Library Street, Sholavaram address (`contact.secondaryAddress`)
- [ ] Trust deed, 12A, 80G registration numbers and PAN (`trustStrip`)
- [ ] Trustees list with photos and roles
- [ ] Trust bank account details with IFSC + UPI ID for donations (must be
      the trust account, not a personal account) — the field now exists
      and is editable at `/admin/settings` → "Bank transfer details"
      (shown on the Contact page once filled in); a QR code image isn't
      supported yet, only text fields
- [ ] Confirm what each donate tier amount actually funds
      (`donateTiers` — amounts are illustrative placeholders)
- [ ] VBS 2023 story: exact dates, location, number of children, theme
      (`news`)
- [ ] 3–4 more consented beneficiary stories beyond the Pulicat / Pastor
      Moses featured story
- [ ] Press coverage (September 2025) article link/scan
- [ ] Social media **footer/header links** (YouTube, Instagram, Facebook)
      — editable at `/admin/settings`, currently empty. Separate from the
      automatic feed below: these are just link-outs with a label.
- [ ] YouTube **channel ID** for the automatic social feed — editable at
      `/admin/settings` → "Automatic social media feed", currently empty
      (the feed quietly shows nothing on `/media` until it's set)
- [ ] Instagram/Facebook developer app + access tokens for the automatic
      social feed — these are server env vars
      (`INSTAGRAM_ACCESS_TOKEN`/`_BUSINESS_ACCOUNT_ID`,
      `FACEBOOK_PAGE_ID`/`_ACCESS_TOKEN`), not something fillable from the
      admin UI; see "Automatic social media feed" above
- [ ] Privacy Policy / Terms of Use / Refund Policy copy (stub pages exist)
- [ ] Real photography for every placeholder-only image slot (see above)
- [ ] Real content for Stories, Transparency and each `our-work/[slug]`
      pillar page — currently permanent "coming soon" stubs and marked
      `noindex` for SEO (see "SEO audit" above); un-stub and remove the
      `noindex`/re-add to `sitemap.ts` once real content exists
- [ ] GA4 Measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID` in `client/.env`)
      to turn on analytics — currently unset, so no tracking script loads
- [ ] Google Search Console verification — either set
      `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in `client/.env` or verify via
      DNS/domain ownership instead, then submit `sitemap.xml` in GSC
- [x] ~~Final spelling: "Rehaboth" vs "Rehoboth"~~ — confirmed **"Rehoboth
      Trust"** from the official brand card; renamed throughout.

## Getting started

```bash
npm install          # installs client + server workspaces
cp client/.env.example client/.env.local
cp server/.env.example server/.env
# then fill in server/.env: MONGODB_URI (a real MongoDB instance/Atlas
# cluster — none is bundled) and JWT_SECRET

npm run dev:client   # http://localhost:3000
npm run dev:server   # http://localhost:4000/api/v1/health

# first admin account (server/.env needs MONGODB_URI + JWT_SECRET set)
ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." \
  npm run seed:admin --workspace=server

# then sign in at http://localhost:3000/admin/login
```

## Tech stack (as specified)

- **Client:** Next.js (App Router, TypeScript, Server Components), Tailwind
  CSS v4, shadcn/ui on Radix primitives, Framer Motion, Lenis, self-hosted
  `@fontsource` fonts, React Hook Form + Zod for the admin forms. TanStack
  Query is installed but not yet used — no client-side data fetching needs
  it while the admin panel is plain server components + form POSTs.
- **Server:** Express 5 + TypeScript (ESM, `tsx` for dev), Helmet, CORS
  allow-list, pino/pino-http logging, Mongoose, bcryptjs + jsonwebtoken
  for admin auth, Zod request validation. Multer/Cloudinary, Nodemailer,
  pdfkit and the Razorpay SDK are added in the donations phase.

## Deploying (later)

Target: client → Vercel, server → Render, database → MongoDB Atlas, images →
Cloudinary. No deploy configs are wired up yet — this is tracked for a later
phase.

Once client and server are on different domains, the admin auth cookie
becomes third-party/cross-site from the browser's point of view (it works
unmodified today only because `localhost:3000` and `localhost:4000` share a
host — cookies ignore port). At that point the cookie needs
`sameSite: "none"` + `secure: true` in `auth.controller.ts`, and a browser
with third-party cookies blocked (Safari ITP, Chrome's phase-out) may still
refuse it — the robust fix is routing `/api/*` through the same domain via a
Vercel/Next.js rewrite or reverse proxy, not just a cookie flag change.
=======
# Rehoboth_trust
>>>>>>> 93b4679c309215a5c209d8f458061b5f1d7d0800
