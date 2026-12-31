import type { MetadataRoute } from "next";
import { siteOrigin } from "@/src/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/find-a-cleaner",
    "/for-cleaners",
    "/company",
    "/company/contact",
  ].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
