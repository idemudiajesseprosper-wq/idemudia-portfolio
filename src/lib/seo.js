export const siteName = "Prosper Idemudia";

export function getSiteUrl() {
  const configuredUrl =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (!configuredUrl) return null;

  try {
    const url = new URL(
      /^https?:\/\//i.test(configuredUrl)
        ? configuredUrl
        : `https://${configuredUrl}`,
    );
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function createPageMetadata({ title, description, path }) {
  const siteUrl = getSiteUrl();
  const url = siteUrl ? `${siteUrl}${path}` : undefined;

  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      locale: "en_US",
      ...(url
        ? {
            url,
            images: [
              {
                url: `${siteUrl}/opengraph-image`,
                width: 1200,
                height: 630,
                alt: "Prosper Idemudia — Full-Stack Web Developer",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteUrl
        ? {
            images: [
              {
                url: `${siteUrl}/twitter-image`,
                width: 1200,
                height: 630,
                alt: "Prosper Idemudia — Full-Stack Web Developer",
              },
            ],
          }
        : {}),
    },
  };
}
