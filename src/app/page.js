"use client";

import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import HeroAtmosphere from "../components/HeroAtmosphere";
import PageMotion from "../components/PageMotion";
import {
  ContactForm,
  EMAIL,
  Label,
  LinkArrow,
  Project,
  projects,
  services,
  skills,
} from "../components/PortfolioParts";
import SiteFooter from "../components/SiteFooter";

export default function Home() {
  return (
    <PageMotion heroDelay={3.7}>
      <div className="site-intro" aria-hidden="true">
        <span className="site-intro-hi">Hi !</span>
        <span className="site-intro-welcome">Welcome :)</span>
      </div>
      <main>
        <section className="hero pad">
          <HeroAtmosphere />
          <div className="hero-grid">
            <div className="hero-medallion hero-animate">
              <Image
                src="/prosper-portrait.jpeg"
                alt="Portrait of Prosper Idemudia"
                fill
                sizes="205px"
                priority
              />
            </div>
            <h1 className="hero-animate">
              Independent full-stack
              <br />
              web developer
            </h1>
            <div className="hero-actions hero-animate">
              <Link className="hero-cta" href="/contact">
                <span>Start a project request</span>
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a
                className="hero-cv"
                href="/Prosper-Idemudia-CV.pdf"
                download="Prosper-Idemudia-CV.pdf"
              >
                <span>Download CV</span>
                <Download size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="hero-scroll hero-animate" href="#about">
            <span>Scroll to see more</span>
            <i aria-hidden="true" />
          </a>
        </section>
        <section id="about" className="about pad">
          <div className="section-top" data-reveal>
            <Label>01 / ABOUT ME</Label>
            <span>A little about the person behind the work.</span>
          </div>
          <div className="about-grid">
            <h2 data-reveal>
              Thoughtful by
              <br />
              design.
              <br />
              <em>Driven</em> by
              <br />
              purpose.
            </h2>
            <div className="about-text" data-reveal>
              <p className="large">
                I turn ideas and complex problems into websites and applications
                people can actually use.
              </p>
              <p>
                As a senior full-stack web developer, I work across the entire
                product experience: understanding the problem, shaping a clear
                interface, and building the technology behind it.
              </p>
              <p>
                I value good collaboration as much as good code. Working closely
                with teams and customers helps me find practical solutions,
                communicate clearly, and deliver work that serves real needs.
              </p>
              <LinkArrow href="/contact">More about working together</LinkArrow>
            </div>
          </div>
        </section>
        <section id="services" className="services pad dark">
          <div className="section-top" data-reveal>
            <Label>02 / WHAT I DO</Label>
            <span>From first idea to finished product.</span>
          </div>
          <div className="services-grid">
            <div data-reveal>
              <h2>
                Good ideas
                <br />
                deserve great
                <br />
                <em>execution.</em>
              </h2>
              <p>
                I bring design sensitivity and development depth to every
                project, from a focused business site to a complex web platform.
              </p>
            </div>
            <div>
              {services.map(([n, title, description]) => (
                <div className="service" key={n} data-reveal>
                  <span>{n}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <ArrowUpRight size={21} strokeWidth={1.4} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="work" className="work pad">
          <div className="section-top" data-reveal>
            <Label>03 / SELECTED WORK</Label>
            <span>A closer look at what I build.</span>
          </div>
          <div className="work-intro" data-reveal>
            <h2>
              Selected
              <br />
              <em>projects.</em>
            </h2>
            <p>
              Two live platforms built around real people and real-world needs.
            </p>
          </div>
          {projects.map((item) => (
            <Project key={item.n} item={item} />
          ))}
        </section>
        <section className="skills pad">
          <div className="section-top" data-reveal>
            <Label>04 / MY TOOLKIT</Label>
            <span>The tools behind the work.</span>
          </div>
          <div className="skills-grid">
            <h2 data-reveal>
              Fluent in the
              <br />
              <em>details.</em>
            </h2>
            <div data-reveal>
              <p>
                My toolkit evolves with the problem. These are the technologies
                I use to build dependable, polished digital experiences.
              </p>
              <div className="skill-list">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="experience pad dark">
          <div className="section-top" data-reveal>
            <Label>05 / EXPERIENCE</Label>
            <span>People, products, and progress.</span>
          </div>
          <div className="experience-grid">
            <h2 data-reveal>
              Built with
              <br />
              <em>people</em> in mind.
            </h2>
            <div>
              <article data-reveal>
                <div className="job-title">
                  <h3>SwiftDU</h3>
                  <span>CO-FOUNDER / PRODUCT & OPERATIONS CONTRIBUTOR</span>
                </div>
                <p>
                  Collaborating with co-founders on product and operations,
                  building positive working relationships, communicating with
                  customers, handling enquiries, resolving user issues,
                  coordinating service delivery, and supporting user
                  acquisition.
                </p>
              </article>
              <article data-reveal>
                <div className="job-title">
                  <h3>Independent development</h3>
                  <span>FREELANCE WEB DEVELOPER</span>
                </div>
                <p>
                  Designing and developing websites and web applications for
                  clients, translating their goals into clear digital
                  experiences and supporting projects from idea through launch.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="contact" className="contact pad">
          <div className="section-top" data-reveal>
            <Label>06 / GET IN TOUCH</Label>
            <span>Have something in mind?</span>
          </div>
          <div className="contact-intro" data-reveal>
            <h2>
              Let’s make
              <br />
              <em>it happen.</em>
            </h2>
            <div>
              <p>
                Whether you have a clear brief or the beginning of an idea, I’d
                love to hear about it.
              </p>
              <a href={`mailto:${EMAIL}`} className="email">
                {EMAIL}
                <ArrowUpRight size={23} />
              </a>
            </div>
          </div>
          <div className="contact-grid">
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
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageMotion>
  );
}
