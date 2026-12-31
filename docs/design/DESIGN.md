# Castiel design system

## Quality bar

A customer can request a cleaner one-handed, see exactly what they have shared, and correct it without starting again. The approved homepage remains unchanged apart from navigation.

## Source of truth

Extracted from `src/index.css`, `src/App.tsx` and the existing components. Read `TOOLKIT.md` and `UNVIBE.md` before UI changes. The written brief overrides these references.

## Colours

| Token          | Value   | Role                        |
| -------------- | ------- | --------------------------- |
| --bg           | #f7f8fa | Page background             |
| --surface      | #ffffff | Cards, inputs               |
| --text         | #0f1620 | Headings and primary text   |
| --text-muted   | #4a5462 | Supporting copy             |
| --text-soft    | #646e7d | Secondary labels            |
| --brand        | #2c46d1 | Primary action              |
| --brand-light  | #3d57e3 | Button top                  |
| --brand-hover  | #253dbb | Hover                       |
| --brand-active | #1f34a2 | Pressed                     |
| --brand-border | #1e3199 | Button edge                 |
| --brand-soft   | #d5defc | Selection and soft emphasis |
| --section-grey | #eef0f3 | Section contrast            |
| --line         | #dfe4ec | Form and card edges         |
| --danger       | #b42318 | Validation errors           |

Other existing surfaces: service wash #eef3ff, about background #5258f2. New gradients are confined to the explicitly requested process illustrations; no gradient text or decorative step numbers.

## Typography

- Headings: Bricolage Grotesque, weights 500–700. Its character is already part of the approved brand.
- Everything else: Outfit, weights 300–700. Friendly, legible body and interface copy.
- The original project loaded these faces through Google Fonts. They are now self-hosted with next/font/local using the exact previous Fontsource variable WOFF2 files, CSS token variables and display=swap; both faces are preloaded. No font substitution.
- Display tracking -0.02em to -0.03em; heading leading 1.05–1.2; body leading 1.5–1.65.
- Existing section headings 30px mobile / 38px desktop; body 14–16px. Booking text inputs at least 16px to prevent iOS zoom.

## Layout, spacing, shapes

- Main content max-width 1180px with 20px mobile / 32px desktop gutters.
- Spacing primarily 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112px.
- Section vertical spacing 80–112px. Related content stays closer than sections.
- Buttons radius 9px; tiles 12–14px; inner image panels 18px; stage 22–26px.
- Cards: white, 1px cool border, restrained shadow, e.g. `0 14px 40px -24px rgba(15,22,32,.14)`.

## Controls

- Reuse `.castiel-btn`: blue vertical shading, darker 1px outline, inset highlight and lower edge, soft blue shadow. Hover rises 1px; pressed moves down 1.5px.
- Secondary controls: white surface, --line border, dark copy; hover cool grey.
- Tap targets at least 44×44px. All controls have visible focus, descriptive labels and inline validation.
- Focus outline 2px --brand with 2px offset.
- Empty request tiles are faint surfaces, not low-contrast labels; filled values always readable.

## Motion

- Existing button easing: cubic-bezier(.16,1,.3,1), 130–150ms.
- Booking feedback: 200–350ms transform/opacity, no bouncing. Short typing pauses only while advancing a question.
- Pixel fades are slow and optional; provide a pause control and reduced-motion static state. Shaders are static snapshots (speed=0) and have CSS fallback backgrounds.
- `prefers-reduced-motion` removes booking transitions and decorative animation.

## Page composition

Square blue pixels dissolve from the top into a centred heading. One illustrated room stage contains a real conversation (45%) and editable request ledger (55%). On phones the ledger becomes a compact collapsible strip above the conversation. The five process illustrations use a 3-column grid with a double-width fourth card. Reuse FAQ and footer, with booking-specific FAQ data.

## References

`refs/pixels-ref.jpeg`, `headline-ref.png`, `panels-ref.png`, `chat-ref.png`, `cards-ref.png`. Borrow composition only, not artwork, wording or brands. The supplied PDF is `ai-design-kit.pdf`; the relevant rules are also readable in `UNVIBE.md`.
