import type { MetadataRoute } from "next";
import { getDestinations, getTourPackages } from "@/lib/queries/public";
import { ARTICLES_DATA } from "@/data/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://exploreindia.example";

  const [destinations, packages] = await Promise.all([
    getDestinations(),
    getTourPackages(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/destinations`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/packages`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/articles`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const destinationRoutes: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${baseUrl}/destinations/${d.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const packageRoutes: MetadataRoute.Sitemap = packages.map((p) => ({
    url: `${baseUrl}/packages/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES_DATA.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...destinationRoutes,
    ...packageRoutes,
    ...articleRoutes,
  ];
}
