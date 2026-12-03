import type { MetadataRoute } from "next";
import { INDEXING_ALLOWED, SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  // Previews and test copies: keep every crawler out.
  if (!INDEXING_ALLOWED) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // Explicitly welcome AI answer-engine crawlers, per the SEO brief.
      { userAgent: "GPTBot", allow: "/", disallow: "/api/" },
      { userAgent: "ClaudeBot", allow: "/", disallow: "/api/" },
      { userAgent: "PerplexityBot", allow: "/", disallow: "/api/" },
      { userAgent: "Google-Extended", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
