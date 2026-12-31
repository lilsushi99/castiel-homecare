# Castiel project instructions

Before any UI work, read docs/design/DESIGN.md, TOOLKIT.md and the Unvibe rules. My written brief overrides them.

Paths: `docs/design/TOOLKIT.md`, `docs/design/UNVIBE.md` (extracted from `docs/design/ai-design-kit.pdf`). Keep the approved homepage intact except changes explicitly requested. The Part 1 brief explicitly migrated Vite to Next.js App Router. Retain Next.js, the existing fonts, colours and components. Parts 2–5 are implemented as a clearly labelled preview. See docs/design/PARTS-2-5.md for the current flow and limitations. Services remains unchanged. The newest footer brief supersedes the photographic footer only; see docs/design/FOOTER.md for its native glass mask, original SVG landscape, mesh and verification. Do not alter navigation or other sections as part of footer work.

The booking flow is a local simulation. Never claim a production match without a real assigned cleaner. Authentication is an explicit credential-free mock for this preview, never a real session. Do not connect real authentication without a separate request. Do not send or log booking addresses or phone numbers. See `docs/design/QA.md` for verification and known integration boundaries.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
