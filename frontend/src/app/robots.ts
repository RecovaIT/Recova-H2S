import type { MetadataRoute } from "next";

/**
 * Intentionally allows crawling so search engines that already indexed
 * h2s.recovahq.com can recrawl and obey the `X-Robots-Tag: noindex` header
 * and `<meta name="robots" content="noindex">`, dropping this subdomain from
 * search results so https://recovahq.com remains the sole canonical brand site.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  };
}