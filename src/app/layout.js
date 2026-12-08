import "./globals.css";
import SiteChrome from "../components/SiteChrome";
import { createPageMetadata, getSiteUrl } from "../lib/seo";

const siteUrl = getSiteUrl();
const description =
  "Prosper Idemudia is a full-stack web developer in Nigeria building fast, thoughtful websites and web applications for businesses and organizations.";

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  ...createPageMetadata({
    title: "Prosper Idemudia | Full-Stack Web Developer",
    description,
    path: "/",
  }),
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prosper Idemudia",
  jobTitle: "Full-Stack Web Developer",
  description,
  sameAs: [
    "https://linkedin.com/in/idemudia-prosper-175570372",
    "https://github.com/idemudiajesseprosper-wq",
  ],
  ...(siteUrl
    ? {
        url: siteUrl,
        image: `${siteUrl}/prosper-portrait.jpeg`,
      }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: The structured data is fixed content serialized with HTML-sensitive characters escaped.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
