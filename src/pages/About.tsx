import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { Reveal } from "../components/Reveal";
import "./About.css";

const values = [
  "Simplicity",
  "Clear communication",
  "Thoughtful design",
  "Responsive development",
  "Practical functionality",
  "Continuous improvement",
];

export function About() {
  usePageMeta(
    "About — Vashu Tyagi",
    "About Vashu Tyagi, a freelance web developer focused on modern, responsive, user-friendly business websites.",
  );

  return (
    <div className="container page">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">About Me</p>
          <h1>Clear websites, built with care</h1>
          <p className="lead">
            I&rsquo;m Vashu Tyagi, a freelance web developer who enjoys creating modern,
            functional and thoughtfully designed websites. My focus is on making online
            experiences clear, attractive and useful for the people who visit them.
          </p>
        </header>
      </Reveal>

      <div className="about-grid">
        <Reveal>
          <section className="card about-card" aria-labelledby="values">
            <h2 id="values">What matters to me</h2>
            <ul className="values-list">
              {values.map((v, i) => (
                <li key={v}>
                  <span className="values-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={120}>
          <section className="card about-card" aria-labelledby="approach">
            <h2 id="approach">My approach</h2>
            <p>
              I believe a good website should do more than look attractive. It should make
              information easy to understand, help visitors find what they need and
              provide a straightforward way to contact the business.
            </p>
            <Link to="/projects" className="btn btn-ghost about-cta">
              See what I build
            </Link>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
