> **Superseded:** This document records the previous glass/hills footer. The newer fixes/partner brief replaces it with the column/grain shader footer. Current implementation and limitations: [FIXES-PARTNER.md](FIXES-PARTNER.md).

# Interactive Castiel footer

## Quality bar and scope

A memorable, genuinely wipeable brand surface that never gets in the way of finding a link or scrolling one-handed.

The new footer brief supersedes the Parts 2–5 photographic footer only. No navigation-menu, homepage-section, booking-flow or Services source changes are part of this update. Next.js 16.5.3 / React 19 / Tailwind 4 and the existing local fonts remain. Motion and Lucide were already installed; **no dependencies were added**.

### Reference limitation

Before editing, the design documentation, toolkit, extracted AI Design Kit/Unvibe rules, current footer, shared pages, breakpoints and brand assets were inspected. The existing `refs/next-build/footer-ref.png` shows the earlier photographic Opnest landscape; no new attachment matching the filled-vector/glass brief was present. The current implementation follows the detailed **new written composition**, not an asserted pixel match to an unavailable image. Supply the matching image for a true reference-overlay comparison.

## Composition

1. **One continuous mesh** behind the entire footer: restrained violet/lavender, blue, mint, blush and white radial fields in a single full-height composition. The fields have independent, slow 43–59-second transform drifts. No per-section gradient backdrops, linear-gradient background, disconnected cards or new libraries. The linear alpha ramp on the SVG is only an illustration-edge mask, not a second coloured background.
2. **Original filled SVG landscape** across the full width: overlapping ridges/troughs, turquoise/green, blue/violet depth, three stylised trees, small clouds and a minimalist home on a crest. Transparent sky and softly masked bottom preserve the underlying mesh. Mobile crops the same vector proportions around the house instead of stretching its geometry. No stock landscape or copied reference artwork.
3. **Four information groups**: existing supplied logo/name and the requested supporting description, then Quick Links, Company and Legal, separated by thin vertical rules. Desktop columns are deliberately unequal; compact screens reflow to a spacious 2×2 arrangement.
4. **Monumental CASTIEL wordmark** in the existing Bricolage Grotesque, 800 weight, normal width. Responsive sizing/controlled tracking keep real text near full width without overflow. Outfit retains readable body, link and control copy. No alternate logo or new font assets.
5. **Real frosted glass**: one native `backdrop-filter` layer, a translucent material wash, soft radial highlights and fine native SVG grain, all clipped by the same live alpha mask. The underlying DOM wordmark is sharp text, not a rasterised screenshot or fake duplicate.
6. **Bottom bar** with one subtle divider, `new Date().getFullYear()` copyright and confirmed social-link slots. Unconfirmed social accounts are explicitly `[CONFIRM]` rather than invented icon URLs.

## Glass implementation

`src/components/FooterGlass.tsx` isolates browser work from the readable footer markup.

- A hidden Canvas 2D backing store holds an **alpha-only mask**. It is sized to the surface, accounts for device pixel ratio up to 2, and caps width at 720 pixels, regardless of 4K screens or 3× phone DPR. The underlying text stays full-resolution.
- Passive native Pointer Events support mouse hover and primary touch/pen contact. Coalesced events and interpolated radial brush dabs make a continuous, feathered trail; destination-out removes frosting, not website pixels.
- Pointer movement does not call React state setters. The mask is published to CSS at most 24 times/second through requestAnimationFrame while marks change. The whole footer is never repainted through canvas. ResizeObserver avoids redundant backing-store resizing and preserves existing strokes.
- After **2.2 seconds of inactivity**, frost gradually returns over roughly **4.2 seconds**. Restoration uses an immutable snapshot plus an absolute opacity curve, avoiding cumulative 8-bit alpha quantisation/banding. Any new stroke interrupts and delays restoration globally; there is no abrupt full-surface reset during a stroke.
- Leaving the viewport or hiding the tab cancels scheduled frames and pauses the colour fields. Observers/listeners/frames are cleaned up on unmount. No perpetual animation-frame loop runs on untouched glass.
- The separate **Pause colours / Resume colours** control does not reset a partially cleaned mask.
- **Reveal wordmark / Frost wordmark** is a normal 44px button, operable with Enter/Space, with visible focus, an associated surface and pressed state. It is a complete keyboard alternative, not a replacement for the pointer interaction.
- `prefers-reduced-motion` freezes the mesh and transitions immediately. Pointer strokes still work, but stay clear until the user chooses Frost wordmark; they do not animate back automatically. The colour-pause control is omitted in this mode. Forced-colours, print and no-scripting styles expose readable static text.
- Touch uses **`touch-action: pan-y pinch-zoom`**, passive listeners, no preventDefault and no pointer capture. Sideways swipes clean; vertical drags remain native scrolling and can cancel the pointer gesture. Pinch zoom is not suppressed.

## Destinations and honest missing data

| Group | Destination |
| --- | --- |
| Quick Links | `/find-a-cleaner`, `/for-cleaners`, `/#services` |
| Company | `/company#about`, `/company#partner`, `/company/contact` |
| Legal | `/privacy`, `/terms` |
| Cookie policy | Shown as **Not published yet**, not a fake link or fabricated page |
| Social accounts | Existing Instagram/X config is unconfirmed; no active external social links. Actual verified HTTPS account URLs render proper icon links with accessible names. No Facebook/LinkedIn/YouTube URLs were provided. |

The existing legal pages remain explicitly pre-launch placeholders. This footer update does not create final policies, a consent manager or live booking/account services.

## Contrast and accessibility

The footer uses scoped tokens consistent with the cool Castiel palette. Calculated against a conservative dark lavender mesh sample `#b9b2e5`:

| Role | Colour | Ratio |
| --- | --- | --- |
| Primary copy | `#24213c` | 7.78:1 |
| Supporting links/copy | `#424354` | 4.88:1 |
| Violet hover | `#44338a` | 5.06:1 |
| Existing blue focus | `#2c46d1` | 3.64:1 |
| Revealed large wordmark | `#382c6b` | 6.07:1 |
| Control border | `#625b78` | 3.21:1 |

The nonessential, initially blurred decorative wordmark is not the only brand identification; the supplied logo/name and all navigation remain readable above it. The SVG landscape and canvas mask are hidden from assistive technology. Links are native anchors; missing policy text is not focusable. Native keyboard and vertical touch navigation are independent of optional motion.

Calculated pairs: [contrast.json](footer/contrast.json). Automated audits also check the actual rendered footer at each size, not just these pairs.

## Verification

```sh
npm run dev                  # inspected before the production build
npm run lint                 # route types + TypeScript, not ESLint
npm run build
npm run start                # stop dev before using the same .next directory
TEST_PRODUCTION=1 npm test
npx tsx scripts/capture-footer.ts
```

- Lint/typecheck and optimized production build pass.
- **31/31 production tests pass**, including all existing booking, SSR/hydration, application privacy, reduced-motion and navigation tests.
- Seven new footer tests cover: real mouse paths/soft edges/untouched regions; delayed partial/full restoration and postponement after another stroke; pause/resume without losing strokes; keyboard Enter/Space/reveal/reset/focus; reduced-motion persistence; real Chromium touch injection and native vertical scrolling; high-DPR mask bounds; resize persistence; route unmount/reinitialisation; link/anchor existence; no fake social/policy destinations; dynamic-year source; readable no-JavaScript markup; 44px controls; almost-full-width text and no overflow at 1440, 834, 600, 390 and 320 pixels.
- Pixel-level assertions read the actual mask, not a mock of pointer handlers. Restoration timing uses the browser clock rather than depending on software-renderer wall-clock speed. The footer test timeout is 60s because the software-rendered animated-glass keyboard case is substantially slower than static checks; this is not a physical-device performance benchmark.
- **14 final production PNGs**: frosted, fully clear and partially wiped states at 1440/834/390/320, plus homepage footer integration at 1440/390. Visual review corrected initial overly condensed/narrow type, a hard vector ridge seam and intrusive screenshot sticky-header overlays. Header/widget visibility is changed only within captures, not in the application.
- [checks.json](footer/checks.json): zero runtime errors, overflow or axe WCAG 2 A/AA/2.1 AA violations at all captured widths. Responsive tests additionally audit 600px.
- Navigation, App, booking page and Services source are unchanged from `6f05865`. Services still has Git blob `142c6edd68782d99f4cd23d38bd577dcd2f8a8e4`.
- Chromium desktop/mobile emulation and visual review only. No claim of physical iOS/Android, Safari/Firefox, screen-reader or sustained GPU/frame-rate certification. Prefixed backdrop-filter/mask properties and a no-backdrop-filter material fallback are included; test the final supplied reference and real devices before launch sign-off.

## Screenshots

| Width | Frosted | Partially wiped | Clear |
| --- | --- | --- | --- |
| Desktop 1440 | [View](footer/footer-1440-frosted.png) | [View](footer/glass-1440-wiped.png) | [View](footer/footer-1440-clear.png) |
| Tablet 834 | [View](footer/footer-834-frosted.png) | [View](footer/glass-834-wiped.png) | [View](footer/footer-834-clear.png) |
| Mobile 390 | [View](footer/footer-390-frosted.png) | [View](footer/glass-390-wiped.png) | [View](footer/footer-390-clear.png) |
| Small mobile 320 | [View](footer/footer-320-frosted.png) | [View](footer/glass-320-wiped.png) | [View](footer/footer-320-clear.png) |

Homepage integration: [1440px](footer/home-footer-1440.png), [390px](footer/home-footer-390.png).

## Delivery

The current branch includes the earlier migration/Parts 2–5 work as well as this scoped footer update; the PR includes that complete branch history. The earlier Vercel production deployment serves `6f05865`. **The footer update is not promoted to production by this task.** Missing video, exact phone assets, unknown business contacts/pricing/staffing/legal details and preview-only integrations remain as documented in PARTS-2-5.md.
