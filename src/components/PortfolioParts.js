"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export const EMAIL = "Idemudiajesseprosper@gmail.com";
export const projects = [
  {
    n: "01",
    title: "JSP Realty",
    category: "Real estate platform",
    url: "https://jsprealtyng.com",
    image: "/jsp-real-shot.jpg",
    mobileImage: "/jsp-mobile.png",
    description:
      "Property listings, rentals, and sales in one place, with a dashboard for keeping availability up to date.",
    tech: "Next.js · React",
  },
  {
    n: "02",
    title: "Winners’ Foundation School",
    category: "School website & management platform",
    url: "https://winnersfoundationschool.com",
    image: "/winners-desktop-2026.jpg",
    mobileImage: "/winners-phone-2026.jpg",
    description:
      "An online home for admissions, school life, and student access, supported by an admin dashboard.",
    tech: "Next.js · React",
  },
];
export const services = [
  [
    "01",
    "Website design & development",
    "Distinctive, responsive websites that communicate clearly and feel effortless to use.",
  ],
  [
    "02",
    "Full-stack web applications",
    "Thoughtful interfaces connected to the systems and data that make them useful.",
  ],
  [
    "03",
    "Business websites",
    "A strong digital presence that makes your business easy to discover and trust.",
  ],
  [
    "04",
    "Digital solutions",
    "Practical tools shaped around real workflows and customer needs.",
  ],
];
export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "MongoDB",
  "Mongoose",
  "REST APIs",
  "Git",
  "GitHub",
  "Vercel",
];
export function Label({ children }) {
  return (
    <span className="label">
      <i />
      {children}
    </span>
  );
}
export function LinkArrow({ href, children, external = false }) {
  if (!external) {
    return (
      <Link className="link-arrow" href={href}>
        {children}
        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a
      className="link-arrow"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
export function Project({ item }) {
  return (
    <article className="project">
      <div className="project-meta" data-reveal>
        <span>FEATURED PROJECT / {item.n}</span>
        <span>{item.category}</span>
      </div>
      <div className="project-showcase">
        <div className="project-info" data-reveal>
          <span className="project-kicker">
            PROJECT {item.n} / DIGITAL EXPERIENCE
          </span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="tech">{item.tech}</span>
          <LinkArrow href={item.url} external>
            View live project
          </LinkArrow>
        </div>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-preview"
          aria-label={`View ${item.title} live`}
          data-number={item.n}
        >
          <div className="desktop">
            <div className="browser-bar">
              <span className="browser-dots">
                <i />
                <i />
                <i />
              </span>
              <span>{new URL(item.url).hostname}</span>
              <span />
            </div>
            <div className="screen">
              <Image
                src={item.image}
                alt={`Live website screenshot of ${item.title}`}
                fill
                sizes="(max-width: 900px) 85vw, 50vw"
              />
            </div>
          </div>
          <div className="mobile">
            <Image
              src={item.mobileImage}
              alt=""
              fill
              sizes="(max-width: 900px) 25vw, 15vw"
            />
          </div>
          <span className="preview-caption">DESKTOP / MOBILE EXPERIENCE</span>
          <span className="preview-icon">
            <ArrowUpRight size={25} />
          </span>
        </a>
      </div>
    </article>
  );
}
export function ContactForm() {
  const [status, setStatus] = useState("");
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus(
      "Your email app should open with the message ready to send. You can also email me directly using the address above.",
    );
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-split">
        <label>
          YOUR NAME
          <input
            name="name"
            autoComplete="name"
            placeholder="How should I call you?"
            required
          />
        </label>
        <label>
          EMAIL ADDRESS
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>
      <label>
        YOUR MESSAGE
        <textarea
          name="message"
          rows="4"
          placeholder="Tell me a little about your project..."
          required
        />
      </label>
      <button type="submit">
        Send message <ArrowUpRight size={20} />
      </button>
      {status && <output>{status}</output>}
    </form>
  );
}
