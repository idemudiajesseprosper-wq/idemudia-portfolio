# Prosper Idemudia portfolio

A Next.js portfolio with Home, About, Work, and Contact pages.

## Develop locally

```bash
npm install
npm run dev
```

## SEO and launch

Set `SITE_URL` to the final public origin (for example, `https://your-domain.com`) in the production environment before building. This enables absolute canonical URLs, the four-page XML sitemap, the sitemap link in `robots.txt`, and absolute structured-data URLs. `NEXT_PUBLIC_SITE_URL` is also supported. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` supplies the production origin automatically when system environment variables are enabled.

Do not set `SITE_URL` to a preview URL. Without a production URL, the site omits canonical URLs and returns an empty sitemap, avoiding incorrect signals before launch.

After launch, check `/robots.txt`, `/sitemap.xml`, and one page's canonical URL on the live site, then submit the sitemap in Google Search Console. Verify ownership there using the method Google provides.
