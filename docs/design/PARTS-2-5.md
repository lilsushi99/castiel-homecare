# Castiel: Parts 2–5 delivery

## Quality bar

A customer can find the next step, understand what is real versus a preview, complete a request one-handed and correct an answer without starting over. A cleaner can understand the work and preview an application without sending personal information.

## What changed

### Shared pages

- The actual supplied Castiel mark, Home, Find a cleaner, For cleaners with a hiring tag, Company and Become a partner. Sticky glass navigation and a solid black Sign in button; keyboard-operable mobile sheet and explicit preview sign-in dialog.
- Three footer link groups: Quick links, Company and Legal. Working destinations, including company/about, contact, partnership information and clearly marked pre-launch legal pages. No dead placeholder hash links.
- Doodles removed. Huge bold white Castiel lettering stands behind a separate transparent photographic foreground hill, over a real green-field/cloudy-sky photo.
- New server-rendered routes: `/for-cleaners`, `/company`, `/company/contact`, `/privacy`, `/terms`. Per-page titles, descriptions, canonical URLs; sitemap updated. Legal placeholders are noindex until approved.

### Home

- Original headline and “cleaning” box retained. `src/lib/settings.ts` sets `showHeroIcons: false`; the assets can be enabled later without rewriting the hero.
- Phone-on-grass activity scene with an HTML/CSS Castiel lock screen and notification stack directly above it. Five distinct line-icon activity types.
- One in-memory `activity-store.ts` integration boundary. It accepts only explicit consent, a first name and a whitelisted coarse area. No address, phone, surname, booking notes or real identifiers are stored. Simulated request/match/confirmation hooks deliberately refuse to publish as real activity. Sample activity is guarded by both the setting and a production check; production shows an honest empty state. A backend feed/verified consent service remains a future integration, not a claimed live service.
- Three original 3D clay avatar heads in an overlapping half-moon. The two other inline photo slots rotate between real sourced interior photos every five seconds, subtly flip on replacement and split on hover until the next image. Reduced motion stops the cycling, split and flip.
- Linked home story: request fields appear, the send completes, only then does the initially empty cleaner slot spin. It reveals the paired example, holds, resets, and cycles through Mary, James, Titi, Lola, Dominion and Tammy, each with its own photo, area and corresponding customer/home/date details. Pink second card and green third tag. All identities are labelled illustrative, not actual assignments.
- Recruitment shows two sourced photos on desktop and one on mobile. The apply action goes to `/for-cleaners#apply`; FAQ Contact us goes to `/company/contact`.
- **Services source remains byte-for-byte unchanged** from the migration commit. Git object hash: `142c6edd68782d99f4cd23d38bd577dcd2f8a8e4`.
- Hero preview tabs now have roving keyboard focus and a correctly labelled tabpanel.

### Find a cleaner

The flow is now:

```text
Location → home type → bedrooms → cleaning type → phone
→ reviewing 6s → looking 6s → pairing 6s
→ mock log in / create account
→ clearly labelled preview cleaner → Confirm booking
→ frequency (recurring only) → date and time → contact preference
→ price and team size [CONFIRM]
```

- The real shadcn/Radix Dialog is portaled at z-index 1001 with a flat dim overlay at 1000, above navigation, video and isolated process artwork. Scrolling locks; focus is trapped, Escape closes, and focus returns to a usable continuation control. Scheduling is inaccessible until the mock session/profile confirmation step. Reload does not preserve a mock account session.
- Editable answers and sanitized, local-only 24-hour drafts are retained. Cancel/clear abort the matching timers; stale matches cannot reopen dialogs. Storage failure is handled without blocking the chat.
- No real account, cleaner assignment, booking, payment, text, WhatsApp or email is created. Every environment labels the flow a simulation; production never claims a real match.
- `src/lib/booking-config.ts` owns stage durations, service prices and the home-type/bedroom team matrix. Unknown amounts and staffing entries are `null`, displayed as `[CONFIRM]`, never zero or an invented price/rule. Confirm the matrix before any real one-or-two-cleaner decision.
- Six equal 3×2 process cards: blue request, green review, pink pairing, violet profile, teal payment and amber arrival. Shared subgrid rows align titles and gradient boundaries. Paper mesh gradients move subtly with CSS fallback; pause and reduced motion stop optional motion.

### For cleaners

- Text-first mobile layout. Asymmetrical six-tile hero in three columns with shared column widths, differing widths between columns and uneven heights. Three stock portraits with flush-left, square-left/rounded-right labels; three requested gradient/text tiles. No invented staff count or “+ number” circle.
- Four tall gradient UI illustrations: account, later secure NIN verification, nearby jobs and payment after work. Heading left/supporting text right on desktop.
- Existing blue-violet grid for expectations, the requested care/punctuality copy and Apply action. Edge-to-edge video region wired for muted in-view playback, captions, sound and pause controls, out-of-view pause and reduced-motion manual playback. See the video limitation below.
- Both Apply links scroll to the preview form: full name, phone, email, area, experience and individual/agency. Field validation, accessible error associations/focus, no native pre-hydration submit, and an honest success preview with the requested “Check your email or phone…” message plus an explicit notice that nothing was sent.
- **No NIN is collected.** No application data is saved, transmitted or logged. NIN belongs to a separately built, encrypted and reviewed verification service under Nigeria’s data protection law.

### Contact

No form. Phone, WhatsApp, social and Calendly scheduling options are clearly presented. Unprovided numbers, handles and booking URL remain `[CONFIRM]`; no false contact links are invented. A verified HTTPS Calendly URL can be set through `NEXT_PUBLIC_CALENDLY_URL`; absent/untrusted values leave a labelled disabled Book a call control.

## Visual system and accessibility

Bricolage Grotesque remains the characterful approved heading face; Outfit retains readable body/forms. Both remain local `next/font` files, with licences. Original cool tokens remain unchanged. The brief explicitly permits the specified glass navigation, gradients, blue-violet grid and amber arrival tile; no unrelated new gradient or decorative-number system was introduced.

Calculated key contrast ratios are in [contrast.json](parts-2-5/contrast.json). Body/supporting text, black/blue buttons and empty slot labels pass 4.5:1; input edges pass 3:1; the muted About text is large text and passes 3:1. Decorative mini-UI is hidden from assistive technology. Necessary controls have labelled focus states; new submit/choice/dialog controls are at least 44px high.

## Verification and screenshots

Commands:

```sh
npm run lint       # Next route type generation + TypeScript; the existing script is not ESLint
npm run build
# With the production build running on port 3000:
TEST_PRODUCTION=1 npm test
npx tsx scripts/capture-parts-2-5.ts
```

- Production build prerenders all seven pages, metadata routes and the 404.
- Tests cover both booking stages, exact simulated 18-second timing, mock-login gate, profile confirmation, edits, recurring/one-off branches, date/time/contact, unknown quotes, cancellation, local draft expiry/storage failure, mobile summary, no overflow, portal stacking, focus/scroll locking, keyboard navigation and reduced motion.
- Additional checks cover seven pages with JavaScript disabled, hydration at both widths, legal/contact destinations, responsive cleaner tiles/recruitment, all named animation beats, consent-safe activity ingestion and preview application privacy/validation.
- Automated axe WCAG A/AA/2.1 AA audits cover every changed page at 1440px and 390px, plus the dialog and post-confirmation chat. The capture report records runtime errors, overflow and accessibility results.
- Final test totals and capture results are recorded in [QA.md](QA.md) and [checks.json](parts-2-5/checks.json).

All changed pages, both widths:

| Page | 1440px | 390px |
| --- | --- | --- |
| Home | [Screenshot](parts-2-5/screenshots/home-1440.png) | [Screenshot](parts-2-5/screenshots/home-390.png) |
| Find a cleaner | [Screenshot](parts-2-5/screenshots/find-a-cleaner-1440.png) | [Screenshot](parts-2-5/screenshots/find-a-cleaner-390.png) |
| For cleaners | [Screenshot](parts-2-5/screenshots/for-cleaners-1440.png) | [Screenshot](parts-2-5/screenshots/for-cleaners-390.png) |
| Company | [Screenshot](parts-2-5/screenshots/company-1440.png) | [Screenshot](parts-2-5/screenshots/company-390.png) |
| Contact | [Screenshot](parts-2-5/screenshots/contact-1440.png) | [Screenshot](parts-2-5/screenshots/contact-390.png) |
| Privacy placeholder | [Screenshot](parts-2-5/screenshots/privacy-1440.png) | [Screenshot](parts-2-5/screenshots/privacy-390.png) |
| Terms placeholder | [Screenshot](parts-2-5/screenshots/terms-1440.png) | [Screenshot](parts-2-5/screenshots/terms-390.png) |

Additional screenshots in the same folder: each page’s initial viewport, activity scene, footer art, both chat stages, each matching stage, account dialog and preview-cleaner dialog. `activities-demo-{width}.png` preserves the development-only sample feed; the production activity captures correctly show no sample bookings. Dialog captures intentionally place the process artwork behind the dim overlay.

## What could not be completed without assets or business/backend input

1. **Pexels video download:** the source page was verified, but the video host is blocked from this sandbox. No fake/empty `expectations.mp4` was fabricated. A clearly labelled placeholder links to the chosen Pexels clip. Add the licensed file at `public/videos/expectations.mp4`; captions/player logic are ready. Review captions against any replacement footage.
2. **Exact phone mockup / full-resolution originals:** the Motion Mockups original was not licensed or purchased. A similar free Unsplash phone-in-grass photograph is used instead; it does not have the reference’s little white flowers. Some local Pexels search downloads are 500px previews, so higher-resolution originals should replace them before a commercial launch. Sources and local derivations are in [CREDITS.md](CREDITS.md).
3. **Real business details:** phone, WhatsApp, social handles, Calendly, service prices, staffing rules, coverage/policies and final legal text require confirmation. No amounts, staff counts, contacts or policy promises were invented. The inherited homepage review claim is retained from the existing site and still needs business verification.
4. **Real services:** no authentication, verified cleaner directory, matching backend, live public activity feed, booking, payment, email/SMS or NIN verification is connected. The module-level activity store is a client integration boundary, not cross-user persistence. Real ingestion needs server-side consent, data minimisation and retention checks.
5. **Test scope:** automated Chromium and visual review, not physical devices, a Safari/Firefox matrix or a live screen-reader/legal/security review. The video’s actual decoding/audio/autoplay cannot be certified until the media file is supplied; missing-file behaviour and reduced-motion controls are implemented.
6. **Delivery:** committed locally on the fixed Arena branch. No push or deployment performed. Configure the verified `NEXT_PUBLIC_SITE_URL` and confirmed business values before launch. Vendored skill/font licence bytes remain untouched; authored-code whitespace checks exclude their existing upstream whitespace.
