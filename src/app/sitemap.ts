import type { MetadataRoute } from "next";
import { news } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes = [
  "",
  "/profil",
  "/jurusan",
  "/berita",
  "/galeri",
  "/ppdb",
  "/kontak",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = routes.map(
    (route): MetadataRoute.Sitemap[number] => ({
      url: route === "" ? `${site.url}/` : `${site.url}${route}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: route === "" ? 1 : 0.7,
    }),
  );

  const newsRoutes: MetadataRoute.Sitemap = news.map(
    (post): MetadataRoute.Sitemap[number] => ({
      url: `${site.url}/berita/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly",
      priority: 0.6,
    }),
  );

  return [...staticRoutes, ...newsRoutes];
}
