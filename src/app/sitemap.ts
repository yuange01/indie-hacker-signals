import type { MetadataRoute } from "next";
import { categories, signals, slugifyCategory } from "@/lib/signals";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://indie-hacker-signals.vercel.app";

  const staticRoutes = ["", "/search", "/newsletter", "/weekly", "/about", "/disclaimer"];
  const dynamicRoutes = [
    ...signals.map((signal) => `/signals/${signal.slug}`),
    ...categories.map((category) => `/categories/${slugifyCategory(category)}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
