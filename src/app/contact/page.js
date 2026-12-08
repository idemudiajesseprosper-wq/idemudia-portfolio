"use client";

import { ArrowUpRight } from "lucide-react";
import PageMotion from "../../components/PageMotion";
import { ContactForm, EMAIL, Label } from "../../components/PortfolioParts";
import SiteFooter from "../../components/SiteFooter";

export default function ContactPage() {
  return (
    <PageMotion>
      <main>
        <section className="inner-hero pad contact-page-hero">
          <div className="section-top hero-animate">
            <Label>LET’S TALK / GET IN TOUCH</Label>
            <span>Available for thoughtful projects.</span>
          </div>
          <div className="inner-hero-content hero-animate">
            <h1>
              Let’s make
              <br />
              <em>it happen.</em>
            </h1>
            <div>
              <p>
                Share the idea, the challenge, or where you’d like to start. I’d
                love to hear what you’re building.
              </p>
              <a className="inner-hero-link" href={`mailto:${EMAIL}`}>
                {EMAIL} <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section
          className="contact pad inner-contact"
          aria-label="Contact Prosper"
        >
          <div className="contact-grid" data-reveal>
            <ContactForm />
            <div className="contact-links">
              <span>OR FIND ME HERE</span>
              <a
                href="https://wa.me/2348145843852"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Prosper on WhatsApp at +234 814 584 3852"
              >
                +234 814 584 3852 <ArrowUpRight size={17} />
              </a>
              <a
                href="https://linkedin.com/in/idemudia-prosper-175570372"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={17} />
              </a>
              <a
                href="https://github.com/idemudiajesseprosper-wq"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={17} />
              </a>
              <a
                href="/Prosper-Idemudia-CV.pdf"
                download="Prosper-Idemudia-CV.pdf"
              >
                Download CV <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageMotion>
  );
}
