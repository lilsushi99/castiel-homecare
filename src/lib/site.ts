// [CONFIRM] Configure NEXT_PUBLIC_SITE_URL with the real domain before launch.
// Vercel supplies its production URL when available. Local development has no invented public domain.
export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
);
