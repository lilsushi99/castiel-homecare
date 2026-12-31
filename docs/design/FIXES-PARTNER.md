# Castiel fixes and partner page

## Implemented

- Recent activities: a fixed-height, maximum-three-visible-card stack above the phone. Sequential 1 → 2 → 3 entry, followed by oldest-out/newest-in every 2.5 seconds. Motion AnimatePresence uses popLayout, stable occurrence keys and layout="position". Only transform/opacity animate; a non-bouncy spring moves remaining cards. A short opacity delay keeps incoming and departing cards from flashing together. Hidden tabs stop the interval, reduced motion presents a static card, and a pause control is available. Samples are clearly labelled **illustrative**, development-only; production retains consented-activity-only policy.
- Footer: replaces mounted hills, mesh and wipeable glass with the supplied native WebGL column/grain shader. One continuous near-black → blue/violet → pale-lavender surface, grouped links, description/social placeholder, copyright, huge Bricolage CASTIEL. CSS linear-gradient fallback works without JS/WebGL or after context loss. 24fps cap, DPR ≤1.5 and backing width ≤1800; hidden/offscreen pausing, resize observation, reduced-motion static render, pause control and cleanup. Old glass/landscape components are historical, unused source.
- Navbar: green recruiting tag positioned relative to For cleaners with matching right edges on desktop/mobile. Charcoal Dashboard opens an honest credential-free login preview. Partner links reach `/become-a-partner`.
- For cleaners: six requested FAQs use the home accordion design. NIN is not collected; policies not supplied remain `[CONFIRM]`.
- Company: four hero actions; Talk to us scrolls to the final combined Speak with us / contact actions / coverage / services section. Named founders and supplied roles, with explicitly unconfirmed portraits. Local company-video player added.
- Partner: three main sections, centred mixed-colour hero, arrow tile, dark story card, founder portrait slot and two factual-status tiles, three investment-discussion cards and Book a call. No form, fabricated metrics, investor names, returns or traction. No stock person relabelled as a founder.
- Intercom: official `@intercom/messenger-js-sdk`, anonymous boot only, mounted only on Company and For cleaners. Shutdown on unmount and stale-import protection. The SDK owns its standard black launcher and any genuine unread state; no synthetic count is created. Without an App ID the black bubble opens an explicit setup placeholder. Video is bottom-left, chat bottom-right, including mobile.
- Players: one shared local player for intro, expectations and company. Muted autoplay, playsInline, loop, native controls, optional sound control, viewport/visibility pausing and reduced-motion manual playback. Expanded intro now starts muted and uses the existing accessible Radix dialog with focus trapping/restoration. Missing files show the exact expected path, not non-functional play controls.

## Content and integration blockers

1. **Real footage is NOT bundled or verified playable.** All three are missing:
   - `public/videos/intro.mp4`
   - `public/videos/expectations.mp4`
   - `public/videos/company.mp4`

   Pexels and Mixkit binary download hosts both returned `curl` exit 35, `OpenSSL SSL_connect: SSL_ERROR_SYSCALL`. Readable source pages were available, MP4 downloads were not. No hotlink, zero-byte file or synthetic clip is presented as real footage. Source candidates and exact URLs are in CREDITS.md. Supply licensed clips, encode H.264/yuv420p/faststart, update posters/captions to match, and perform actual footage playback acceptance. Current posters reuse locally credited stock stills; they are not founders.
2. `NEXT_PUBLIC_INTERCOM_APP_ID` is absent. Configure a real workspace App ID and rebuild; then test live delivery, unread count and route cleanup in that workspace. The real hosted Messenger cannot be end-to-end validated without it. The placeholder never sends a message.
3. `NEXT_PUBLIC_CALENDLY_URL` is absent. The existing HTTPS Calendly validation is reused. Calls stay disabled and labelled `[CONFIRM]` until supplied.
4. Verified founder photographs, social accounts, service-area policy, investment stage/terms/allocations and cleaner policies remain `[CONFIRM]`. `src/lib/company.ts` is the explicit portrait replacement point.
5. Booking/auth/payment remain previews. No NIN, third-party booking data, contact details or application data is sent to Messenger. A live-chat/privacy consent review is needed before enabling it in production.
6. Activity samples remain disabled in production. The recordings demonstrate labelled development samples, not real transactions or a fabricated public feed.

## Verification

- `npm run lint` (Next route type generation + TypeScript), production `npm run build`, and `TEST_PRODUCTION=1 npm test`: **37/37 passed on the final exact source**; the exact rerun is recorded in QA.md.
- Player tests fulfil only MP4 requests with `tests/fixtures/player-test-h264.mp4`, a tiny original FFmpeg test-pattern/sine clip. This verifies H.264 decoding, autoplay/mute/inline/loop, modal playback and expectations playback at 1440/390. It is test-only, never in public or the application bundle. It does **not** meet the real people-footage acceptance criterion.
- `scripts/capture-fixes-partner.ts`: all eight routes at 1440/390, full-page and top screenshots plus footer closeups. `fixes-partner/checks.json` records **zero page exceptions, zero horizontal overflow, zero axe WCAG A/AA violations** at all 16 combinations. This is automated Chromium coverage, not physical-device or Safari certification.
- `scripts/record-activities.ts`: controlled-clock 11-second full cycles at 1440/390, verifies settled counts 1/2/3/3/3, fixed card heights, no phone overlap and hidden-tab timer suspension. The transient zero-opacity exiting DOM node is retained by AnimatePresence for its exit, not a fourth visible card. Videos and raw geometry are in `fixes-partner/activities-cycle-{1440,390}.{mp4,json}`.
- HowCastielWorksSection, ServicesSection and FindCleanerPage source blobs are unchanged. New activity composition is confined to RecentBookingsPanel and scoped styles.

## Reproduce

```sh
npm run build
npm start
TEST_PRODUCTION=1 npm test
npx tsx scripts/capture-fixes-partner.ts
# Separate DEVELOPMENT server for explicitly labelled samples:
npx next dev --webpack --hostname 0.0.0.0 --port 3001
npx tsx scripts/record-activities.ts
# Encode recorded PNGs with local FFmpeg, 4fps, libx264/yuv420p/faststart.
```

Work stays on the existing Arena branch/PR. No merge or new production deployment is authorized/performed.
