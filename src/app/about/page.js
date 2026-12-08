import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PageMotion from "../../components/PageMotion";
import { Label } from "../../components/PortfolioParts";
import SiteFooter from "../../components/SiteFooter";

const EMAIL = "Idemudiajesseprosper@gmail.com";

const skillGroups = [
  [
    "01",
    "Frontend",
    [
      "HTML5 & CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive design",
    ],
  ],
  [
    "02",
    "Backend",
    [
      "Node.js",
      "Next.js API routes",
      "REST APIs",
      "Authentication & application logic",
    ],
  ],
  [
    "03",
    "Data & tools",
    [
      "MongoDB",
      "Mongoose",
      "Git & GitHub",
      "VS Code",
      "Vercel",
      "MongoDB Atlas",
      "Paystack",
    ],
  ],
];

const capabilities = [
  [
    "Full-stack development",
    "Complete web applications, from responsive interfaces to backend systems, databases, and authentication.",
  ],
  [
    "Website development",
    "Modern websites for businesses, organizations, and individuals, built for usability and performance.",
  ],
  [
    "UI/UX & product thinking",
    "Intuitive experiences shaped by user needs, business objectives, and practical functionality.",
  ],
  [
    "Problem solving",
    "Technology-driven solutions that make real processes easier and more efficient.",
  ],
];

const principles = [
  "Collaboration",
  "Clear communication",
  "Ownership",
  "Continuous learning",
  "User focus",
  "Attention to detail",
];

export default function AboutPage() {
  return (
    <PageMotion>
      <main className="about-page">
        <section className="about-hero pad" aria-labelledby="about-title">
          <div className="about-hero-meta hero-animate">
            <span>PROSPER IDEMUDIA / DEVELOPER</span>
            <span>NIGERIA / WORLDWIDE</span>
          </div>
          <h1 id="about-title" className="hero-animate">
            about me<span>.</span>
          </h1>
          <div className="about-hero-bottom">
            <div className="about-hero-intro hero-animate">
              <span className="about-kicker">MORE THAN JUST WRITING CODE</span>
              <p>
                I’m Prosper Idemudia, a full-stack web developer from Nigeria. I
                build meaningful digital experiences and solve real-world
                problems through technology.
              </p>
              <p>
                I take ideas from concept to reality—designing intuitive
                interfaces, developing functional systems, and creating products
                that address actual business needs.
              </p>
              <a href="#journey" className="about-scroll-link">
                Explore my story <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="about-portrait hero-animate">
              <Image
                src="/prosper-portrait.jpeg"
                alt="Portrait of Prosper Idemudia"
                fill
                sizes="(max-width: 700px) 88vw, 38vw"
                priority
              />
              <span>PROSPER IDEMUDIA</span>
            </div>
          </div>
        </section>

        <section
          id="journey"
          className="about-section pad"
          aria-labelledby="journey-title"
        >
          <div className="section-top" data-reveal>
            <Label>01 / MY JOURNEY</Label>
            <span>Curiosity into craft.</span>
          </div>
          <div className="about-split">
            <h2 id="journey-title" data-reveal>
              Ideas into
              <br />
              <em>impact.</em>
            </h2>
            <div className="about-prose" data-reveal>
              <p className="about-lead">
                I believe great software starts with understanding people.
              </p>
              <p>
                My approach goes beyond making websites look good. I focus on
                the problem, what users actually need, and solutions that are
                practical, reliable, and easy to use.
              </p>
              <p>
                With a Computer Science background from Western Delta
                University, I’ve developed skills in frontend and backend
                development, databases, and application design. Independent
                development, client work, and a technology-driven business have
                taught me how to translate requirements into working products.
              </p>
              <p>
                I’m continuously learning and exploring better ways to build
                software.
              </p>
            </div>
          </div>
        </section>

        <section
          className="about-section about-capabilities pad"
          aria-labelledby="capabilities-title"
        >
          <div className="section-top" data-reveal>
            <Label>02 / WHAT I DO</Label>
            <span>From idea to finished product.</span>
          </div>
          <div className="about-split">
            <h2 id="capabilities-title" data-reveal>
              Built for the
              <br />
              <em>real world.</em>
            </h2>
            <p className="about-section-intro" data-reveal>
              I combine design sensitivity and development depth to build useful
              products around real people and real business needs.
            </p>
          </div>
          <div className="about-card-grid">
            {capabilities.map(([title, description], index) => (
              <article className="about-card" key={title} data-reveal>
                <span>0{index + 1}</span>
                <ArrowUpRight size={21} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section pad" aria-labelledby="skills-title">
          <div className="section-top" data-reveal>
            <Label>03 / TECHNICAL EXPERTISE</Label>
            <span>The tools behind the work.</span>
          </div>
          <div className="about-split">
            <h2 id="skills-title" data-reveal>
              Tools with
              <br />
              <em>purpose.</em>
            </h2>
            <div className="about-skill-groups">
              {skillGroups.map(([number, title, items]) => (
                <div className="about-skill-group" key={number} data-reveal>
                  <div className="about-skill-heading">
                    <span>{number}</span>
                    <h3>{title}</h3>
                  </div>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-section about-experience pad"
          aria-labelledby="experience-title"
        >
          <div className="section-top" data-reveal>
            <Label>04 / PROFESSIONAL EXPERIENCE</Label>
            <span>People, products, and progress.</span>
          </div>
          <div className="about-split">
            <h2 id="experience-title" data-reveal>
              Learning by
              <br />
              <em>building.</em>
            </h2>
            <div className="about-timeline">
              <article data-reveal>
                <span className="about-timeline-dot" aria-hidden="true" />
                <span className="about-role">INDEPENDENT WEB DEVELOPER</span>
                <h3>Client & independent projects</h3>
                <p>
                  I build websites and applications for real business and
                  organizational needs—from understanding requirements and
                  planning solutions to development, deployment, and
                  improvements.
                </p>
              </article>
              <article data-reveal>
                <span className="about-timeline-dot" aria-hidden="true" />
                <span className="about-role">
                  CO-FOUNDER / PRODUCT & OPERATIONS CONTRIBUTOR
                </span>
                <h3>SwiftDU</h3>
                <p>
                  I collaborate with co-founders and teammates on product and
                  operational decisions. Customer-facing work—answering
                  enquiries, understanding needs, resolving issues, and
                  coordinating services—has strengthened my communication,
                  teamwork, and problem solving.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="about-section pad"
          aria-labelledby="education-title"
        >
          <div className="section-top" data-reveal>
            <Label>05 / EDUCATION & APPROACH</Label>
            <span>Grounded in people.</span>
          </div>
          <div className="about-split">
            <div data-reveal>
              <h2 id="education-title">
                Always
                <br />
                <em>evolving.</em>
              </h2>
              <div className="about-degree">
                <span>EDUCATION</span>
                <h3>B.Sc. Computer Science</h3>
                <p>Western Delta University, Nigeria</p>
              </div>
            </div>
            <div className="about-principles" data-reveal>
              <p className="about-lead">
                Great software comes from understanding people as much as
                technology.
              </p>
              <p>Principles I bring to every project:</p>
              <ul>
                {principles.map((item, index) => (
                  <li key={item}>
                    <span>0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          className="about-section about-work pad"
          aria-labelledby="work-title"
        >
          <div className="section-top" data-reveal>
            <Label>06 / SELECTED WORK</Label>
            <span>Real projects, real outcomes.</span>
          </div>
          <div className="about-split">
            <h2 id="work-title" data-reveal>
              Made to be
              <br />
              <em>used.</em>
            </h2>
            <div className="about-work-list">
              <a
                href="https://jsprealtyng.com"
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
              >
                <span>01 / REAL ESTATE</span>
                <strong>JSP Realty</strong>
                <p>
                  A property website with an admin dashboard for listings and
                  availability.
                </p>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href="https://winnersfoundationschool.com"
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
              >
                <span>02 / EDUCATION</span>
                <strong>Winners’ Foundation School</strong>
                <p>
                  A school website and management platform with admissions
                  information and student and administrator portals.
                </p>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/work" className="about-text-link" data-reveal>
                Explore selected work{" "}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="about-cta pad" aria-labelledby="cta-title">
          <div className="section-top" data-reveal>
            <Label>07 / LET’S WORK TOGETHER</Label>
            <span>Open to meaningful opportunities.</span>
          </div>
          <div className="about-cta-grid">
            <div data-reveal>
              <h2 id="cta-title">
                Let’s build something
                <br />
                <em>meaningful.</em>
              </h2>
              <p>
                Whether you’re a recruiter, a business seeking a digital
                solution, or a team building something useful, I’d love to
                connect.
              </p>
              <Link className="hero-cta" href="/contact">
                <span>Get in touch</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="about-socials" data-reveal>
              <a href={`mailto:${EMAIL}`}>
                Email <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/idemudia-prosper-175570372"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/idemudiajesseprosper-wq"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </PageMotion>
  );
}
