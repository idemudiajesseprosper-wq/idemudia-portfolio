import { getSiteUrl } from "../lib/seo";

export default function sitemap() {
  const siteUrl = getSiteUrl();

  if (!siteUrl) return [];

  return ["", "/about", "/work", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
