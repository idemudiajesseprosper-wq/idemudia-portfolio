import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Prosper Idemudia | Start a Project",
  description:
    "Contact Prosper Idemudia to discuss a website, web application, or digital project. Find email, WhatsApp, LinkedIn, and GitHub contact options.",
  path: "/contact",
});

export default function ContactLayout({ children }) {
  return children;
}
