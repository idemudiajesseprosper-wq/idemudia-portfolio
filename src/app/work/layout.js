import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "Web Development Projects | Prosper Idemudia",
  description:
    "Explore selected websites and digital projects built by Prosper Idemudia, including JSP Realty and Winners' Foundation School.",
  path: "/work",
});

export default function WorkLayout({ children }) {
  return children;
}
