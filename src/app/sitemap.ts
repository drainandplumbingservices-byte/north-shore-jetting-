import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { serviceAreas, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const stamped = "2026-12-28";

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services/hydro-jetting",
    "/services/residential",
    "/services/commercial",
    "/service-areas",
    "/about",
    "/contact",
    "/blog",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: stamped,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const areas = serviceAreas.map((area) => ({
    url: `${base}/service-areas/${area.slug}`,
    lastModified: stamped,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...areas, ...posts];
}
