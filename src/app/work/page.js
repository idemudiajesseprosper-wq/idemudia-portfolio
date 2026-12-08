"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PageMotion from "../../components/PageMotion";
import { Label, Project, projects } from "../../components/PortfolioParts";
import SiteFooter from "../../components/SiteFooter";

export default function WorkPage() {
  return (
    <PageMotion>
      <main>
        <section className="inner-hero pad">
          <div className="section-top hero-animate">
            <Label>SELECTED WORK / 01—02</Label>
            <span>Made for people. Built to last.</span>
          </div>
          <div className="inner-hero-content hero-animate">
            <h1>
              Work that
              <br />
              <em>works.</em>
            </h1>
            <div>
              <p>
                Purposeful digital experiences shaped around real businesses,
                their teams, and the people they serve.
              </p>
              <Link className="inner-hero-link" href="/contact">
                Have a project in mind <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section className="work pad inner-work" aria-label="Selected projects">
          {projects.map((item) => (
            <Project key={item.n} item={item} />
          ))}
        </section>
        <section className="inner-end pad">
          <span data-reveal>YOUR IDEA COULD BE NEXT</span>
          <h2 data-reveal>
            Let’s build something
            <br />
            <em>meaningful.</em>
          </h2>
          <Link className="hero-cta" href="/contact" data-reveal>
            <span>Start a project</span> <ArrowRight size={17} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </PageMotion>
  );
}
