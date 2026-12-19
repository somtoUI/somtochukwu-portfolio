const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Used for SEO links. Set NEXT_PUBLIC_SITE_URL if you add a custom domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
