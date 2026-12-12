import { useRef } from "react";
import { Link } from "react-router-dom";
import { featuredIds, projects } from "../data/projects";
import { site } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { useParallax } from "../hooks/useParallax";
import { Reveal } from "../components/Reveal";
import { BrowserFrame } from "../components/BrowserFrame";
import { ProjectDeck } from "../components/ProjectDeck";
import { Tilt } from "../components/Tilt";
import "./Home.css";

const services = [
  {
    title: "Business websites",
    text: "Professional websites that make it easier for customers to discover your business, understand your services and get in touch.",
  },
  {
    title: "Multi-page websites",
    text: "Organised websites that present detailed information through clear navigation and thoughtful page structures.",
  },
  {
    title: "Website redesigns",
    text: "Modernise an outdated website with a cleaner visual identity, improved layout and a more intuitive experience.",
  },
];

const steps = [
  {
    n: "01",
    title: "Understand",
    text: "I learn about your business, audience and goals before deciding what the website needs to do.",
  },
  {
    n: "02",
    title: "Design and build",
    text: "I create a clear layout, develop the website and make sure it works across different screen sizes.",
  },
  {
    n: "03",
    title: "Review and launch",
    text: "I test the main interactions, refine the details and help prepare the website for launch.",
  },
];

const marqueeItems = [
  "Business websites",
  "Multi-page websites",
  "Website redesigns",
  "Landing pages",
  "Responsive builds",
  "Performance",
  "Accessibility",
];

export function Home() {
  usePageMeta(
    "Vashu Tyagi — Freelance Web Developer",
    "Vashu Tyagi builds modern, responsive websites for businesses. Explore selected work and get in touch.",
  );
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  useParallax(parallaxRef, { strength: 0.12, max: 72 });
  const featured = featuredIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero container">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">Freelance Web Developer</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero-title">
              Building modern websites for businesses that want to grow.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">
              I design and develop clean, responsive websites that help businesses showcase
              what they do, communicate clearly and create a better experience for their
              customers.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">
                Explore My Work
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Let&rsquo;s Talk
              </Link>
            </div>
          </Reveal>
          {site.availableForProjects && (
            <Reveal delay={320}>
              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                {site.availabilityLabel}
              </p>
            </Reveal>
          )}
        </div>
        <Reveal delay={200} className="hero-visual">
          <div className="hero-parallax" ref={parallaxRef}>
            <Tilt max={2.5} glare={false}>
              <BrowserFrame />
            </Tilt>
          </div>
        </Reveal>
      </section>

      {/* ---------- SERVICE MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-half" key={copy}>
              {marqueeItems.map((item) => (
                <span className="marquee-item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- SELECTED WORK ---------- */}
      <section className="section" aria-labelledby="selected-work">
        <div className="container featured">
          <div className="featured-copy">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Selected Work</p>
                <h2 id="selected-work">Websites for different business needs</h2>
                <p className="lead">
                  Recent work includes a quiet-luxury property agency and a members&rsquo;
                  strength club, alongside sites for restaurants, schools, salons, clinics
                  and a handloom business.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="featured-actions">
                <Link to="/projects" className="btn btn-ghost">
                  View all {projects.length} projects
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120} className="featured-deck">
            <ProjectDeck projects={featured} />
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section" aria-labelledby="services">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Services</p>
              <h2 id="services">What I can build for you</h2>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <article className="card service-card">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="section" aria-labelledby="process">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Process</p>
              <h2 id="process">Simple, clear, collaborative</h2>
            </div>
          </Reveal>
          <ol className="process-list">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="process-step">
                <span className="process-num" aria-hidden="true">
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section" aria-labelledby="home-cta">
        <div className="container">
          <Reveal>
            <div className="card cta-panel">
              <h2 id="home-cta">Have a website project in mind?</h2>
              <p>Tell me a little about your business and what you want your website to do.</p>
              <Link to="/contact" className="btn btn-primary">
                Let&rsquo;s Talk
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
