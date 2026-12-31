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

- React 19, Vite 8, Tailwind 4, TypeScript; no framework replacement or router dependency needed for one static route.
- Vercel is explicitly configured to use `npm ci`, because the repository also retains its historical bun.lock. Use package-lock.json as the current npm dependency source.
- libphonenumber-js validates Nigerian and international numbers. Fontsource packages self-host the existing fonts with display=swap; the same names remain in the original tokens.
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
npx tsx scripts/capture-design.ts # Refresh the 1440px/390px screenshots and axe reports
```

PDF extraction used a local ignored Python venv with pypdf. Screenshots and test results are documented in QA.md; generated browser reports stay ignored.

On macOS or Windows, install the regular Playwright browser first with `npx playwright install chromium`. Linux tests use the npm-supplied Chromium and extracted support libraries automatically. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can point to an existing Chromium installation.
