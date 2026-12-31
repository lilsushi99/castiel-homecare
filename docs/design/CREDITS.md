# Asset credits and provenance

## Part 1 framework migration

No new photography, video or generated artwork was added to the website. Existing `src/assets/images/` files were moved byte-for-byte to `public/images/` and imported by `next/image`. Their previous provenance was not recorded in the repository; do not assume these inherited assets have verified photography licences or model consent. The later visual brief requires locally downloaded Pexels/Unsplash photography, source URLs and consent-safe activity data. That replacement belongs to Parts 2–5, not this preservation-only migration.

The optional intro video remains absent. Its existing labelled placeholder is retained; no replacement media or fictitious source was invented.

## Fonts

Exact previously installed Fontsource variable font files, now bundled in `app/fonts/` and served by `next/font/local`:

- Bricolage Grotesque: https://github.com/ateliertriay/bricolage — SIL Open Font License, bundled as `app/fonts/BRICOLAGE-LICENSE.txt`.
- Outfit: https://github.com/Outfitio/Outfit-Fonts — SIL Open Font License, bundled as `app/fonts/OUTFIT-LICENSE.txt`.
- Fontsource upstream distribution: https://github.com/fontsource/font-files.

## User-supplied composition references

Saved under `docs/design/refs/next-build/`: `notifications-ref.png`, `phone-grass.png`, `avatars-ref.png`, `castiel-logo.png`, `footer-ref.png`, `cleaners-hero-ref.png`. These are supplied references for the deferred visual work, not licensed website photography. None was cropped into a website asset in Part 1. The supplied design PDF remains `docs/design/ai-design-kit.pdf`; its readable rules remain `UNVIBE.md`.
