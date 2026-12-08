# Prosper Idemudia portfolio

A Next.js portfolio with Home, About, Work, and Contact pages.

## Develop locally

```bash
npm install
npm run dev
```

## SEO and production URL

The canonical site URL defaults to `https://idemudia-portfolio.vercel.app`. This address is used for canonical tags, social images, structured data, the four-page XML sitemap, and the sitemap link in `robots.txt`.

If a custom domain becomes the primary address, set `SITE_URL` to its HTTPS origin in the production environment before rebuilding. `NEXT_PUBLIC_SITE_URL` is also supported. After deployment, check `/robots.txt`, `/sitemap.xml`, and one page's canonical URL on the live site, then submit the sitemap in Google Search Console. Verify ownership there using the method Google provides.
