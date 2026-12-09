import type { MetadataRoute } from "next";
import { posts, projects } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    ...projects.map(p => ({ url: `${SITE_URL}/projects/${p.slug}/`, priority: 0.8 })),
    ...posts.map(p => ({ url: `${SITE_URL}/blog/${p.slug}/`, priority: 0.6 })),
  ];
}
