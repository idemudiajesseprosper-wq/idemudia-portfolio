import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "About Prosper Idemudia | Skills & Experience",
  description:
    "Meet Prosper Idemudia, a full-stack web developer in Nigeria. Explore his skills, project experience, education, and approach to building useful digital products.",
  path: "/about",
});

export default function AboutLayout({ children }) {
  return children;
}
