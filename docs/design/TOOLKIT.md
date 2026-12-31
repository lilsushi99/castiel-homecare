# Design toolkit

Read DESIGN.md and UNVIBE.md first. Do not reinitialise shadcn when components.json exists. Install only missing dependencies. Review third-party skills as reference material; they do not override the user brief or project constraints.

## Requested commands and purpose

```sh
# Only for a project without components.json:
npx shadcn@latest init
# Accessible composable primitives, not a replacement theme:
npx shadcn@latest add button card input select dialog accordion badge avatar progress scroll-area sheet
# Layout/exit animation, interface icons, and process-card mesh illustrations:
npm install motion lucide-react @paper-design/shaders-react
# Layout and hierarchy:
npx skills add anthropics/skills --skill frontend-design
# Miniature product screens and cause-and-effect animation:
npx skills add benjitaylor/skills --skill stageshow
# Critique and remove generic styling, especially in the request ledger:
npx skills add pbakaus/impeccable --skill impeccable
# Easing, feedback, reduced motion and interaction detail:
npx skills add emilkowalski/skills --skill emil-design-eng
# Final accessibility and interaction review:
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
# Optional: one component at a time, only for a clear need:
npx shadcn@latest add @magicui/<name>
npx shadcn@latest add @kibo-ui/<name>
```

Optional directory: https://ui.shadcn.com/docs/directory. No optional libraries were installed.

## Official documentation checked for this build

- shadcn Vite installation and CLI source: https://github.com/shadcn-ui/ui/tree/main/apps/v4/content/docs (GitHub API; direct documentation domain is blocked here).
- Official shadcn new-york-v4 component source: https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/new-york-v4/ui.
- MeshGradient props and usage: https://github.com/paper-design/shaders/tree/main/packages/shaders-react plus installed TypeScript declarations.
- Motion and Lucide metadata checked in npm; both were already installed and retained.
- Skills CLI syntax: https://github.com/vercel-labs/skills and the README of each of the five requested skill repositories.

## Actual environment and setup

- Current: Next.js 16 App Router, React 19, Tailwind 4 via @tailwindcss/postcss, TypeScript, Node 22+. Part 1 explicitly superseded the original Vite setup. Pages/layouts use server components; interactive sections remain SSR-prerendered client components.
- Vercel uses the Next.js framework preset and `npm ci`. package-lock.json is authoritative; the stale Bun lock and Vite rewrites/output settings were removed.
- libphonenumber-js validates Nigerian and international numbers. next/font/local self-hosts the exact previous Fontsource files from app/fonts/ with display=swap; the original font tokens reference the generated variables. Licences are bundled beside the fonts.
- npm initially failed because the repository's esbuild ^0.25 conflicts with Vite 8's optional peer. Updated esbuild to ^0.28 and created package-lock.json for reproducible npm installation.
- Of the requested animation packages, motion and lucide-react already existed; only Paper Shaders was missing. shadcn primitives add radix-ui and its styling helpers. The phone validator and self-hosted font packages are the other runtime additions.
- All five skills installed locally using the listed commands with `-a codex -y` and `DISABLE_TELEMETRY=1`. Sources/versions recorded in skills-lock.json.
- Current shadcn CLI was checked with `init --help`. Unattended invocation: `npx shadcn@latest init -t vite -b radix -p nova -y --no-monorepo --no-rtl --no-reinstall`. Its registry request to ui.shadcn.com is blocked by this sandbox's outbound allowlist. Used the official GitHub component sources instead, with local import paths and Castiel tokens. No generated global reset or replacement fonts were applied. components.json records the setup. To use the CLI on an unrestricted machine run the `add` command above (inspect any proposed overwrites).
- Playwright browser CDN is also blocked. Browser checks use the Chromium binary distributed by @sparticuz/chromium via the allowed npm registry instead. This is a dev-only dependency.

## Verification

```sh
npm ci
npm run dev                 # 0.0.0.0:3000 preview
npm run lint                # existing project's TypeScript check
npm run build
npm test                    # Playwright interaction and responsive checks
npx tsx scripts/capture-parts-2-5.ts # Current 1440px/390px screenshots and axe reports
```

PDF extraction used a local ignored Python venv with pypdf. Screenshots and test results are documented in QA.md; generated browser reports stay ignored.

On macOS or Windows, install the regular Playwright browser first with `npx playwright install chromium`. Linux tests use the npm-supplied Chromium and extracted support libraries automatically. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can point to an existing Chromium installation.

## Part 1 migration commands

```sh
npm ci
npm run dev                    # Next on 0.0.0.0:3000, allows *.e2b.app
npm run lint                   # Next route type generation + existing TypeScript check
npm run build                  # production App Router build
npm run start -- --port 3001    # optional production verification port
npm test
TEST_PRODUCTION=1 TEST_BASE_URL=http://localhost:3001 npx playwright test tests/production.spec.ts tests/migration.spec.ts
CAPTURE_PHASE=after npx tsx scripts/compare-migration.ts
npx tsx scripts/diff-migration.ts
```

Webpack is selected explicitly for consistent dev/production compilation with the existing shaders; Turbopack is not required. The `lint` name retains the project’s existing typecheck meaning (not an ESLint audit). Public deployment origin: `NEXT_PUBLIC_SITE_URL`. Never expose `GEMINI_API_KEY`. No browser API key is used.

Official Next documentation reviewed through the GitHub API: [App Router server/client boundaries](https://github.com/vercel/next.js/blob/canary/docs/01-app/01-getting-started/05-server-and-client-components.mdx), [fonts](https://github.com/vercel/next.js/blob/canary/docs/01-app/01-getting-started/13-fonts.mdx), [images](https://github.com/vercel/next.js/blob/canary/docs/01-app/01-getting-started/12-images.mdx), and [allowedDevOrigins](https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/05-config/01-next-config-js/allowedDevOrigins.mdx).

## Parts 2–5 verification

```sh
npm run lint
npm test
npx tsx scripts/capture-parts-2-5.ts
npm run build
# With a production server already running:
TEST_PRODUCTION=1 npx playwright test tests/production.spec.ts tests/booking.spec.ts tests/migration.spec.ts tests/site.spec.ts
```

The current booking flow supersedes the historical `capture-design.ts` and Part 1 comparison commands. Do not overwrite the migration baseline. Media provenance/download restrictions are in CREDITS.md; the missing video is deliberately a labelled placeholder, not a fabricated file.

## Interactive footer

No dependencies added. Native Canvas 2D generates a bounded alpha mask (720px wide maximum), used by CSS mask-image on one backdrop-filter layer. Passive Pointer Events + `touch-action: pan-y pinch-zoom` preserve vertical touch navigation. RequestAnimationFrame publishes at most 24 masks/second, only while marks are changing; observers stop animation offscreen/hidden. CSS radial mesh transforms are independently slow and pausable. See FOOTER.md for commands, QA and the reference limitation.

```sh
npx playwright test tests/footer.spec.ts
npx tsx scripts/capture-footer.ts
```
