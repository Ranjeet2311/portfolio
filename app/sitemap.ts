import type { MetadataRoute } from "next";
import { posts } from "./data/blog-posts";
import { SITE_URL } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services", "/projects", "/articles", ...posts.map((post) => `/articles/${post.slug}`)]
    .map((path) => ({ url: new URL(path, SITE_URL).href }));
}
