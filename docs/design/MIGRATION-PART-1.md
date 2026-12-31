# Part 1: Next.js App Router migration

## Outcome

Migrated the existing Vite website to Next.js 16.5.3 App Router, React 19, TypeScript and Tailwind 4. No Parts 2–5 redesign or booking-flow changes are included. The quality bar is unchanged: a customer can request a cleaner one-handed, understand what they shared and edit it without restarting.

### Implementation

- Server `app/layout.tsx`, `app/page.tsx`, and `app/find-a-cleaner/page.tsx`; existing interactive components prerender their text into HTML and hydrate on the client. Static About and pixel-band markup is composed through server children. No client-only shell or `ssr: false` workaround.
- Client boundaries cover state, event handlers, effects and animation. Browser drafts restore after hydration, without overwriting persisted data. The reduced-motion subscription uses a matching server snapshot, eliminating hydration warnings without suppressing them. The existing video placeholder also checks for media errors that occurred before hydration, so an early missing-file response cannot leave a blank video.
- Exact existing Bricolage Grotesque and Outfit WOFF2 files through `next/font/local`, with bundled licences. Headings keep the expressive approved face; body and controls retain Outfit's legibility. Original sizes, weights and spacing are unchanged.
- Existing images moved byte-for-byte into `public/images/`, statically imported through `next/image`, retaining intrinsic dimensions, CSS sizing/crops, and quality 100. No new photographic content. See [credits](CREDITS.md) for inherited provenance limitations.
- Per-page titles, descriptions, canonical and Open Graph metadata; `app/sitemap.ts` and `app/robots.ts` list only implemented routes. Unknown paths now return a real 404 rather than silently rendering the homepage.
- `NEXT_PUBLIC_SITE_URL` configures the public origin. Server-only secrets remain unprefixed. Vite-only `import.meta.env.DEV` guards now use `process.env.NODE_ENV`; production cannot show a simulated matched result.
- Replaced obsolete Vite entry/config, SPA deployment rewrites and stale Bun lock. npm lockfile, Next Vercel preset, PostCSS and TypeScript configuration are current. Existing shadcn setup retained, not reinitialised.
- Sole intentional icon change: existing activity sparkle replaced by a plain brush line icon under the no-sparkles rule. The deferred navigation, footer, photo, activity-data and booking redesigns are not bundled into this migration.

## Verification

| Check | Result |
| --- | --- |
| `npm run lint` | Pass: Next route type generation + TypeScript, retaining the existing lint script's typecheck semantics; not an ESLint audit |
| `npm run build` | Pass: both pages, sitemap, robots and 404 prerendered |
| `npm test` against Next development | 19 passed; 1 production-only test intentionally skipped |
| Production tests | 7 passed: six migration checks plus production match-safety guard |
| HTML with JavaScript disabled | Both routes readable, with heading/body/footer text, metadata and local-font styles |
| Hydration | No hydration errors on either route at either width, including restored draft and reduced motion |
| Booking regression | Input validation, edits, recurring flow, local persistence/expiry/storage failure, matching stages/cancellation, dialogs, mobile summary, keyboard navigation and pause/reduced-motion controls passed |
| Automated axe WCAG A/AA/2.1 AA | Zero violations on both routes at 1440px and 390px in production |
| Overflow / runtime exceptions | None in all four captures; document width equals viewport width |
| Preview host | HTTP 200 with an `*.e2b.app` Host; server bound to `0.0.0.0` |

Production verification command (production server on port 3001):

```sh
TEST_PRODUCTION=1 TEST_BASE_URL=http://localhost:3001 npx playwright test tests/production.spec.ts tests/migration.spec.ts
CAPTURE_URL=http://localhost:3001 npx tsx scripts/audit-migration.ts
```

The original booking colour ratios remain documented in [QA.md](QA.md): no token changes or new palette. Existing body copy remains above 4.5:1 and necessary booking boundaries/focus rings above 3:1. `--bg` #f7f8fa, `--text` #0f1620, `--text-muted` #4a5462 and `--brand` #2c46d1 are unchanged. The audit is automated Chromium verification, not a physical-device/Safari/Firefox or screen-reader certification.

## Before / after screenshots

Captured on the original Vite site before changing application code, then repeated on Next at the same widths, locale, timezone and reduced-motion setting. Full-page dimensions match exactly. These are not claimed to be bit-identical: running mini-illustrations can be captured at different frames; image optimisation may introduce tiny pixel differences. After fixing the pre-hydration media error race, all captures differ by less than 0.01%. Transparent pixel-difference images and raw checks are saved alongside the captures.

| Page | Width | Exact before/after height | Changed pixels* | Before | After | Diff |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Home | 1440 | 6049 | 0.0004% | [Before](migration-part-1/before/home-1440.png) | [After](migration-part-1/after/home-1440.png) | [Diff](migration-part-1/home-1440-diff.png) |
| Home | 390 | 8919 | 0.0013% | [Before](migration-part-1/before/home-390.png) | [After](migration-part-1/after/home-390.png) | [Diff](migration-part-1/home-390-diff.png) |
| Find a cleaner | 1440 | 3655 | 0% | [Before](migration-part-1/before/find-a-cleaner-1440.png) | [After](migration-part-1/after/find-a-cleaner-1440.png) | [Diff](migration-part-1/find-a-cleaner-1440-diff.png) |
| Find a cleaner | 390 | 5086 | 0.0091% | [Before](migration-part-1/before/find-a-cleaner-390.png) | [After](migration-part-1/after/find-a-cleaner-390.png) | [Diff](migration-part-1/find-a-cleaner-390-diff.png) |

*Pixelmatch threshold 0.1, ignoring antialias-only differences. The screenshots and difference masks were visually reviewed; differences are localised, not global typography/layout drift. The default home capture does not expose the activity tab's intentional icon replacement; the tab is covered by interactive tests.

Data: [before](migration-part-1/before/checks.json), [after](migration-part-1/after/checks.json), [comparison](migration-part-1/comparison.json), [accessibility](migration-part-1/accessibility.json).

Reproduce the after capture with a dev server running:

```sh
CAPTURE_PHASE=after npx tsx scripts/compare-migration.ts
npx tsx scripts/diff-migration.ts
```

Do not overwrite the saved Vite baseline. The capture script waits for hydration, fonts, lazy images and all five shader canvases before freezing the frame; shaders retain their existing CSS fallback.

## Limitations and next steps

1. Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin before deploying. It falls back to Vercel's production hostname when available, then localhost for local development; no business domain was invented.
2. No deployment, push, authentication, backend booking, payment or real message sending was performed. Production stays pending until a genuine matching integration exists.
3. The existing optional `/videos/intro.mp4` is absent; its labelled placeholder remains. Its known media 404 is explicitly excluded from console-error assertions, not hidden from the report. All other errors fail the hydration tests.
4. Existing policy placeholders, sample homepage activity/cleaner imagery and unverified inherited media are unchanged under the preservation-only Part 1 scope. Later consent-safe data and real-media requirements remain outstanding for Parts 2–5.
5. The entire later visual brief remains deferred: new navbar/footer, redesigned homepage sections, revised prematch flow/pricing, six process cards, `/for-cleaners` and company/contact pages. Reference files are preserved under `refs/next-build/` for that work.
6. The upstream skill sources remain untouched; whitespace validation excludes their pre-existing CRLF/trailing whitespace.

Authored-code whitespace validation excludes `.agents/**` and the verbatim upstream `app/fonts/*LICENSE.txt` files, which contain pre-existing CRLF/trailing whitespace. Licences and skill sources are not reformatted.
