# Castiel

Next.js App Router, React, TypeScript and Tailwind CSS. Parts 2–5 add the shared brand navigation/footer, refreshed homepage, staged booking preview, cleaner careers/application page and company/contact pages. Services is unchanged.

## Latest footer update

The shared footer now uses one continuous animated mesh, original filled SVG hills and a native masked frosted-glass CASTIEL wordmark. Pointer/touch strokes clear soft trails; keyboard reveal/reset and reduced-motion controls are available. See [footer implementation and QA](docs/design/FOOTER.md). Existing navigation and other sections are unchanged by this footer update.

## Local development

Node 22+ and npm:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open port 3000. The server binds to `0.0.0.0` and permits Arena preview hosts. Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin before deployment; it supplies canonical URLs, sitemap and robots metadata. Secrets must not use the `NEXT_PUBLIC_` prefix.

```sh
npm run lint   # Next route types + TypeScript checking, not ESLint
npm run build
npm run start
npm test       # dev server; includes keyboard/reduced-motion/SSR checks
```

Vercel uses the Next.js preset and `npm ci`. No SPA rewrites or `dist` output are required. Do not run dev and production builds simultaneously against a single `.next` output directory.

## Safety and scope

The booking flow and login are explicit local simulations; no real booking, authentication, payment or outbound message service is connected. Production never claims a real assignment and never shows sample activity. Drafts stay in browser storage for 24 hours. Existing placeholder policies and absent intro-video placeholder remain explicit.

Read [AGENTS.md](AGENTS.md), [design rules](docs/design/DESIGN.md), [toolkit](docs/design/TOOLKIT.md), [Unvibe](docs/design/UNVIBE.md), [asset provenance](docs/design/CREDITS.md) and the [current Parts 2–5 report](docs/design/PARTS-2-5.md) before changing the UI.
