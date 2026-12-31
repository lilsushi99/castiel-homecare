> **Current fixes/partner update:** See [FIXES-PARTNER.md](FIXES-PARTNER.md) and `fixes-partner/checks.json` for the latest scope, screenshots and integration blockers. Older QA/deployment notes below are historical.

# Latest: interactive footer

See [FOOTER.md](FOOTER.md) for the current footer implementation, pointer/touch/keyboard verification, responsive screenshots and reference limitation. It supersedes the Parts 2–5 photographic footer only; the older results below remain historical.

- Lint/typecheck and production build pass; final production suite: **31 passed**.
- Seven footer tests include mouse feathering/restoration, persistent reduced-motion strokes, real touch wiping/native scrolling, keyboard reveal/frost, pause/resume, resize/unmount cleanup, real link/anchor destinations and no fake policy/social links.
- Responsive checks at 1440/834/600/390/320; capture report and 14 screenshots in `docs/design/footer/`. No axe violations or overflow detected in the recorded checks.
- Original SVG landscape, existing fonts/logo, no added dependencies. Navigation and Services remain unchanged from `6f05865`.
- No matching new reference attachment was available; exact visual parity with that unavailable image is not certified. Cookie policy is unpublished; social URLs are unconfirmed. No production redeploy as part of this PR task.

---

# Current status: Parts 2–5

See [PARTS-2-5.md](PARTS-2-5.md) for the current verification, 1440px/390px screenshots of every changed page, and limitations. Earlier migration and booking results below are historical.

## Current Parts 2–5 verification

- `npm run lint`: PASS (Next route types + TypeScript; existing script semantics, not ESLint).
- `npm run build`: PASS; all seven pages plus metadata routes and 404 prerendered.
- Final `TEST_PRODUCTION=1 npm test`: **24 passed**, none skipped. Covers production sample suppression, both chat stages, 18-second matching, mock session/profile gating, unknown prices/staffing, cancellation, storage, portal/focus/scroll lock, mobile, keyboard, animation/reduced motion, SSR and application privacy.
- Final production screenshots: **48 PNGs**, including full-page and top views of all seven changed pages at 1440px/390px, activity/foreground art, both chat stages, all matching phases and account/cleaner dialogs. The two `activities-demo` images are explicitly from development, not production.
- `docs/design/parts-2-5/checks.json`: no runtime/hydration errors, no document overflow and no axe WCAG A/AA/2.1 AA violations in any page/width capture or post-confirmation chat audit. Expected absent intro/expectations media 404s are explicitly excluded from console-error assertions; their visible placeholders and source limitations are documented, not hidden.
- Services remains unchanged: Git blob `142c6edd68782d99f4cd23d38bd577dcd2f8a8e4`.
- Preview host returns HTTP 200; Next production server binds to 0.0.0.0:3000 and the development config permits *.e2b.app.
- No backend or deployment connected. The missing video, resized stock photos, unconfirmed contact/Calendly/pricing/team rules/legal text and genuine service integrations remain explicit limitations in the current report.

---

# Current status: Part 1 migration

The application now uses Next.js App Router. See [MIGRATION-PART-1.md](MIGRATION-PART-1.md) for the current implementation, commands, 19 passing development tests, 7 passing production checks, and before/after screenshots. The original booking verification below is historical; its design ratios and integration limits remain applicable, but its Vite routing and preview commands are superseded.

---

# Find a cleaner — verification and handover

Verified 2026-12-31 on branch `arena/14ff9e8c-castiel-homecare`.

## Result

- `/find-a-cleaner` is a lazy-loaded React/Vite page. A Vercel rewrite supports direct visits and reloads.
- The homepage `<main>` source was compared with base commit `67f53dd7ab22634acc8ced8d499a5293ff3df4ca` and is byte-for-byte unchanged. FAQ and footer retain their original default rendering; optional props enable reuse on the new page.
- The shared navbar is sticky, uses a 65% page-colour background with blur(16px) saturate(160%), and links to the new route. The home root uses overflow-x: clip rather than hidden so it does not become an unwanted sticky scroll ancestor. Mobile navigation now traps focus and restores it to its trigger.
- The same approved Bricolage Grotesque and Outfit faces are self-hosted, not replaced. This removes the external font-CDN dependency.

## Checks run

| Check                                                                                         | Result                                                     |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `npm run lint` (existing TypeScript lint command)                                             | Passed                                                     |
| `npm run build`                                                                               | Passed                                                     |
| `npm test`                                                                                    | 13 passed; production-only test intentionally skipped here |
| `TEST_PRODUCTION=1 TEST_BASE_URL=http://localhost:3001 npm test -- --grep 'production build'` | 1 passed against fresh built output                        |
| Full-page axe WCAG 2 A/AA + 2.1 AA scans at 1440px and 390px                                  | No detected violations                                     |
| In-progress request scans at both widths, expanded mobile summary, result dialog              | No detected violations                                     |
| Page runtime errors during screenshot captures                                                | None                                                       |
| Document widths at 1440px, 720px and 390px                                                    | Equal to viewport; no horizontal overflow                  |
| `git diff --check` on authored files (excluding vendored `.agents` skills)                                                                            | Passed                                                     |

`npm run preview -- --host 0.0.0.0 --port 3001` served the production verification. The regular dev preview remains on port 3000. The existing Vite config emits a non-blocking notice about its use of `__dirname` and a future config loader; this does not prevent building or serving.

### Interaction coverage

- Recurring and one-time requests, all three match stages, and both simulated outcomes.
- Both WhatsApp and phone-call pending-result wording.
- Each field type: restricted choices, street/area text, date and time of day, Nigerian and international phone validation.
- Inline errors preserve typed input. Dates in the past, impossible dates, invalid phone numbers and unsupported choices are rejected.
- Editing earlier answers preserves later answers. Moving away from recurring clears its frequency; moving back asks for frequency again.
- Chat replies and request tiles both edit answers. Completed drafts reload into review rather than automatically submitting again.
- Cancelling matching aborts it without a late popup.
- Both account buttons display explicit placeholders and preserve the draft.
- Draft persistence, expired/malformed storage, unavailable storage, and destructive clear confirmation.
- Enter to send, next-question keyboard focus, focus trapping, Escape, mobile menu focus return, and visible focus indicators.
- Reduced-motion static states; normal motion pause/play; CSS shader fallback when WebGL is unavailable.
- Desktop and expanded mobile geometry checks ensure the chat header and composer stay inside the stage and tile values are not clipped.

## Calculated contrast

Relative-luminance WCAG contrast ratios (not visual guesses):

| Foreground / background                                     | Ratio   |
| ----------------------------------------------------------- | ------- |
| Primary text #0f1620 / page #f7f8fa                         | 17.10:1 |
| Supporting text #4a5462 / page #f7f8fa                      | 7.22:1  |
| Placeholder #596779 / white                                 | 5.77:1  |
| Customer reply #223978 / #e1eafe                            | 9.04:1  |
| Error #b42318 / white                                       | 6.57:1  |
| White / lightest primary-button blue #3d57e3                | 5.72:1  |
| Input/choice boundary #8091aa / white                       | 3.21:1  |
| Input/choice boundary #8091aa / #fafcff                     | 3.12:1  |
| Focus #2c46d1 / #edf2fc                                     | 6.44:1  |
| Navbar #243044 / worst-case glass over black #a1a1a3        | 5.15:1  |
| Active navbar #152b93 / worst-case glass over black #a1a1a3 | 4.53:1  |

Body copy passes 4.5:1; necessary new input boundaries and focus rings pass 3:1. Decorative miniature UI inside the process illustrations is hidden from assistive technology and is not an interactive control. Empty tile faintness comes from surfaces, not illegible labels. Booking control targets are at least 44px high on mobile. The approved footer is reused unchanged.

## Screenshots

In `docs/design/screenshots/`:

- `find-a-cleaner-1440.png` and `find-a-cleaner-390.png`: complete pages with all five Paper MeshGradient canvases loaded.
- `find-a-cleaner-1440-top.png` and `find-a-cleaner-390-top.png`: initial viewports.
- `find-a-cleaner-1440-in-progress.png`: live request with five answers and date picker.
- `find-a-cleaner-390-in-progress.png`: expanded, scrollable mobile summary with visible values and date controls.
- `find-a-cleaner-matched-demo.png`: simulated match modal and account placeholders.
- `checks.json`: axe, runtime-error and overflow results from the capture run.

Regenerate while the dev server runs:

```sh
npx tsx scripts/capture-design.ts
```

The installed upstream skill sources are preserved byte-for-byte with their lock file. Their existing trailing whitespace/Windows line endings are excluded from the authored-code whitespace check.

## Integration boundaries and limitations

1. **Matching is simulated.** `src/lib/booking.ts::requestMatch()` is the single replacement point. The development preview exposes both outcomes under Demo controls. Production always returns pending and cannot display a simulated match. Replace this with a backend assignment response before accepting real bookings; only a real assigned cleaner may produce a production matched result.
2. **No authentication or payment implementation.** Log in and Create account intentionally remain placeholders. No cleaner identity is displayed. The process-card profile/pay controls are non-interactive illustrations.
3. **No requests or follow-up messages are sent.** The result explicitly says so. All booking data stays in localStorage under `castiel.booking.v1`, with a 24-hour draft lifetime, guarded parsing and a Clear request action. Nothing personal is put in URLs or logs. Future authentication can resume via `readDraft()` on the same browser/origin; integrate server-side drafts and consent/retention rules before launch.
4. **Unknown policies remain `[CONFIRM]`.** Coverage, supplies, payment, cancellation and response-time policies need business confirmation. No delivery-time guarantees or cleaner identities were invented.
5. **Network restrictions:** ui.shadcn.com and the Playwright browser CDN are blocked here. The requested primitives were installed from the official shadcn GitHub source instead of its registry CLI; Chromium came from the npm-distributed test package. All five requested skills were installed. See TOOLKIT.md for exact commands and sources.
6. **Testing scope:** automated Chromium checks and visual screenshot review, not a physical iPhone/Android, Safari/Firefox matrix or live screen-reader session. Automated accessibility checks are useful but do not replace an assistive-technology review.
7. **No deployment or push requested/performed.** Changes are committed locally on the fixed Arena branch. The existing npm scripts and Vercel build configuration are ready for a later deployment.

Authored-code whitespace validation excludes `.agents/**` and the verbatim upstream `app/fonts/*LICENSE.txt` files, which contain pre-existing CRLF/trailing whitespace. Licences and skill sources are not reformatted.


## Final fixes/partner verification — 2026-12-31

- `npm run lint`: PASS (Next type generation and TypeScript).
- `npm run build`: PASS, eight public page routes plus metadata/not-found routes.
- Final exact `TEST_PRODUCTION=1 npm test`: **37/37 PASS**, 1.8 minutes. Includes unchanged booking/privacy regression coverage, anonymous SDK lifecycle boundary, scoped placeholder/navigation, navbar alignment, cleaner FAQ, Company/partner structure, shader fallback and desktop/mobile synthetic H.264 player-contract tests.
- Final production capture: all eight routes at **1440×1000** and **390×1000**, 32 full/top page PNGs plus two footer closeups in `fixes-partner/`; **zero axe A/AA violations, zero page exceptions, zero horizontal overflow** in all 16 cases (`checks.json`).
- Activity development capture: full **11-second cycle** at both widths; assertions passed for settled 1/2/3/3/3 cards, fixed heights, stack above phone and timer stopped for 10 hidden seconds. Two H.264 recordings plus raw geometry JSON saved. Samples are labelled illustrative and stay off in production.
- Exact hash comparison passed for unchanged HowCastielWorksSection (`0b46238fc539790ae114face57442e10b838c8fa`), ServicesSection (`142c6edd68782d99f4cd23d38bd577dcd2f8a8e4`) and src/FindCleanerPage (`61f7e35ff76583a3056d1a8aedd258a03cdbbf93`).
- Authored-source `git diff --check`: PASS. Upstream skill/license exclusions retained.
- Real media acceptance remains **BLOCKED**, not passed: three absent MP4s, Pexels/Mixkit binary hosts fail TLS. Playback tests used a test-only synthetic fixture, not real people footage. App ID, Calendly, verified portraits and business-policy confirmations are also outstanding. See FIXES-PARTNER.md and CREDITS.md.
- This update is committed/pushed to the existing PR branch only. No new production deployment or main merge was requested/performed. The sandbox preview serves the verified production build.
