<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 9. Ecosystem SEO, Crawl Boundaries & IndexNow

* **Canonical SEO Domain:** `https://recovahq.com` (served by `RecovaHQ`) is the sole canonical public marketing and SEO site, owning `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/feed.xml`, Google Search Console verification (`googlebb0d87880cbdc1e4.html`), Bing Webmaster Tools (`msvalidate.01`), and IndexNow (`2937262d3db3374a32e855dece33aa87.txt`).
* **Strict Non-Indexing for H2S:** `h2s.recovahq.com` MUST never compete with or outrank `https://recovahq.com`. Keep `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex` in `frontend/next.config.ts`, `noindex, nofollow` metadata in `frontend/src/app/layout.tsx` and `page.tsx`, and crawl-allowing `frontend/src/app/robots.ts` so search engines process de-indexing.
* **IndexNow Workflow:** After deploying new or updated public marketing/guide pages in `RecovaHQ`, run `npm run seo:indexnow` from `RecovaHQ` to notify Bing, Copilot, ChatGPT Search, DuckDuckGo, and Yandex. Never submit `h2s.recovahq.com` to sitemaps or IndexNow.