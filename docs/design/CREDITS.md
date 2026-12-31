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

## Parts 2–5: locally bundled editorial media

The following Pexels/Unsplash photographs were obtained through image search and saved locally. The table uses the image's actual Pexels photo ID (search result landing pages sometimes pointed to a related item). No supplied composition screenshot was cropped into a photographic asset. Photos show stock models/interiors, not actual Castiel staff, customers or assignments; the UI labels example names accordingly. These services permit free use under their respective licences; do not imply model endorsement.

Pexels licence: https://www.pexels.com/license/

Unsplash licence: https://unsplash.com/license

| Local file under `public/images/editorial/` | Source |
| --- | --- |
| phone-grass.jpg | https://unsplash.com/photos/iphone-on-grass-field-1HqfZSREk1E |
| hills-sky.jpg | https://www.pexels.com/photo/37399448/ |
| hill-source.jpg | https://www.pexels.com/photo/green-grass-field-under-blue-sky-4112378/ (Matteo Badini) |
| front-hill.png | Local transparent foreground derived from `hill-source.jpg`, resized and masked into its own hill layer. |
| cleaning-care.jpg | https://www.pexels.com/photo/6197046/ |
| cleaner-home.jpg | https://www.pexels.com/photo/9462153/ |
| cleaner-work.jpg | https://www.pexels.com/photo/8287264/ |
| mary.jpg | https://www.pexels.com/photo/12403526/ |
| james.jpg | https://www.pexels.com/photo/cheerful-young-black-man-smiling-at-camera-5984158/ |
| titi.jpg | https://www.pexels.com/photo/6426695/ |
| lola.jpg | https://www.pexels.com/photo/4699079/ |
| dominion.jpg | https://www.pexels.com/photo/a-man-in-black-suit-smiling-while-looking-at-the-camera-7821736/ |
| tammy.jpg | https://www.pexels.com/photo/9462161/ |
| home-1.jpg | https://www.pexels.com/photo/36215272/ |
| home-2.jpg | https://www.pexels.com/photo/35574723/ |
| home-3.jpg | https://www.pexels.com/photo/35822328/ |
| home-4.jpg | https://www.pexels.com/photo/bright-minimalist-living-room-with-sunlight-35395078/ |

Image-search downloads are resized previews; some are only 500px wide. Replace with higher-resolution originals from the same pages for a full-resolution commercial launch. Direct downloads from the image/video hosts are blocked in this sandbox. The selected alternative phone photo does not include the reference's little white flowers; the exact Motion Mockups original was not purchased or reused. The Castiel lock screen is rendered in HTML/CSS over the actual phone photograph.

### Original illustrations and brand

- `public/images/avatars/{mary,james,titi}.png`: three original AI-generated clay-style avatar heads made for this build, not real people or photography. Generated individually and resized to 256×256 for the inline half-moon grouping. The supplied avatar grid was used only as a style reference, never cut up.
- `public/brand/castiel-logo.png`: the actual logo supplied by the user (`image-4.png`), used with permission implicit in this request. `public/icon.png` is a resized version. No invented alternative mark.

### Expectations video: download unavailable

Selected footage: Tima Miroshnichenko, “People Cleaning a House”, Pexels: https://www.pexels.com/video/people-cleaning-a-house-6195513/ (20 seconds, free Pexels licence).

The source page was verified, but downloading from `videos.pexels.com` failed with an outbound TLS/network error. **No fake or zero-byte `expectations.mp4` was created.** The current player has a labelled missing-file placeholder; the verified source link is recorded here. Download the clip under its licence and save it as `public/videos/expectations.mp4`. The player is already wired for muted in-view playback, pause when out of view, reduced-motion manual playback, captions and sound toggling. `expectations.vtt` supplies an original visual-description caption track; review it against any replacement clip.

## Previous interactive footer update (superseded)

- `src/components/FooterLandscape.tsx`: original hand-authored filled SVG composition for Castiel (layered hills, three trees, small clouds and a house). No stock landscape or reference artwork is used by the current footer. The old photographic source files remain for historical captures; they are not imported by the new footer.
- `src/footer.css`: original CSS radial mesh and tiny inline SVG turbulence texture, generated natively; no external texture or animation/canvas library.
- Footer logo reuses the supplied `public/brand/castiel-logo.png`; typography reuses the existing self-hosted Bricolage Grotesque and Outfit. Interface icons use the existing Lucide package; the X mark is a simple inline brand vector, rendered only if a verified account is configured. No social accounts were invented.
- Reference check: `refs/next-build/footer-ref.png` is the earlier photographic Opnest composition. It is not the filled-vector/glass reference described in the latest written brief. No new matching image was attached or found; the new footer follows the detailed written composition, not a falsely claimed pixel match.


## Fixes and partner page

- User-supplied design references are saved under `refs/fixes-partner/` (navbar tag, chat bubble, footer layouts/gradient, button and partner references). They are design references, not website photography.
- Current footer: native WebGL column/grain shader supplied in the user brief, integrated in `src/components/FooterGradient.tsx`; CSS fallback in `src/footer.css`. No image generator, external shader library or stock landscape is used by this footer. Historical SVG/glass components are unmounted.
- Founder portrait slots remain explicitly `[CONFIRM]`. `editorial/dominion.jpg` is a historical stock photo, **not** Dominion Castiel; it is not used as a founder portrait. No unidentified uploaded portrait was labelled as a founder.
- Local player posters reuse `cleaner-home.jpg` (intro), `cleaning-care.jpg` (expectations), and `home-4.jpg` (company), credited above. Stills do not imply working video playback or endorsement.
- Exact verified Pexels candidate: Tima Miroshnichenko, 20 seconds, “People Cleaning a House”: https://www.pexels.com/video/people-cleaning-a-house-6195513/ ; licence https://www.pexels.com/license/ ; attempted MP4 https://videos.pexels.com/video-files/6195513/6195513-uhd_1440_2560_25fps.mp4 . Download failed with TLS/SSL exit 35. No clip bundled.
- Alternative Mixkit candidate discovered in https://mixkit.co/free-stock-video/cleaning/ : https://mixkit.co/free-stock-video/woman-cleaning-her-house-in-detail-21380/ ; collection licence link https://mixkit.co/license/#videoFree . Attempted MP4 https://assets.mixkit.co/videos/preview/mixkit-woman-cleaning-her-house-in-detail-21380-large.mp4 failed with the same TLS/SSL exit 35. Individual clip licence/details still need confirmation before use. No clip bundled.
- All three requested real MP4s remain absent. VTT tracks are original sample descriptions and **must be reviewed/replaced against the final footage**, including spoken captions if any. No downloaded source or successful real-footage playback is claimed.
- `tests/fixtures/player-test-h264.mp4`: original 3-second FFmpeg testsrc2 pattern plus sine audio, generated solely for isolated player tests, not footage, never served by the production site. FFmpeg was obtained temporarily through PyPI imageio-ffmpeg; its binary and build tools remain ignored in `.cache/`, not repository/application dependencies.
