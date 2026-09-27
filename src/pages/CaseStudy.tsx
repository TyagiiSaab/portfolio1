import { Link, Navigate, useParams } from "react-router-dom";
import { getProject } from "../data/projects";
import { gmailCompose } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { Reveal } from "../components/Reveal";
import { Shot } from "../components/Shot";
import { StatusBadge } from "../components/StatusBadge";
import "./CaseStudy.css";

function FeatureGroup({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="feature-group">
      <h3>{title}</h3>
      <ul>
        {items.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

export function CaseStudy() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  usePageMeta(
    project ? `${project.name} — Vashu Tyagi` : "Project — Vashu Tyagi",
    project
      ? `${project.name} (${project.category}): ${project.tagline}`
      : "Project case study.",
  );

  if (!project) return <Navigate to="/404" replace />;

  const enquirySubject = `Website project enquiry — ${project.name}`;
  const enquiryBody = `Hi Vashu,\n\nI saw your ${project.name} (${project.category}) in your portfolio and would like to discuss a similar website for my business.\n\nAbout my business:\n`;

  return (
    <div className="container page">
      <Reveal>
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>
        <header className="case-head">
          <div className="case-head-top">
            <p className="eyebrow">{project.category}</p>
            <StatusBadge status={project.status} />
          </div>
          <h1>{project.name}</h1>
          <p className="lead">{project.tagline}</p>
        </header>
      </Reveal>

      <Reveal>
        <Shot
          shot={project.screenshots[0]}
          projectName={project.name}
          letter={project.accentLetter}
          ratio="16 / 8"
        />
      </Reveal>

      <div className="case-grid">
        <Reveal>
          <section className="case-block" aria-labelledby="cs-overview">
            <h2 id="cs-overview">
              <span className="case-num">01</span> Project overview
            </h2>
            <p>{project.description}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="case-block" aria-labelledby="cs-objective">
            <h2 id="cs-objective">
              <span className="case-num">02</span> Objective
            </h2>
            <p>{project.objective}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="case-block" aria-labelledby="cs-approach">
            <h2 id="cs-approach">
              <span className="case-num">03</span> Approach
            </h2>
            <p>{project.approach}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="case-block" aria-labelledby="cs-features">
            <h2 id="cs-features">
              <span className="case-num">04</span> Features
            </h2>
            <div className="feature-groups">
              <FeatureGroup title="Working" items={project.features.working} />
              <FeatureGroup title="Visual demonstration" items={project.features.visual} />
              <FeatureGroup title="Planned" items={project.features.planned} />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="case-block" aria-labelledby="cs-showcase">
            <h2 id="cs-showcase">
              <span className="case-num">05</span> Design showcase
            </h2>
            <div className="showcase-grid">
              {project.screenshots.slice(1).map((s, i) => (
                <Shot
                  key={i}
                  shot={s}
                  projectName={project.name}
                  letter={project.accentLetter}
                />
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="case-block" aria-labelledby="cs-demo">
            <h2 id="cs-demo">
              <span className="case-num">06</span> Live demo
            </h2>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Open live demo
              </a>
            ) : (
              <p className="case-note">
                A public demo link isn&rsquo;t available for this project yet. Ask for a
                walkthrough — I&rsquo;m happy to show how it works over a call.
              </p>
            )}
          </section>
        </Reveal>

        <Reveal>
          <section className="card case-enquiry" aria-labelledby="cs-enquiry">
            <h2 id="cs-enquiry">
              <span className="case-num">07</span> Project enquiry
            </h2>
            <p>
              Want something like this for your business? Tell me about your project and
              let&rsquo;s explore what we can build.
            </p>
            <div className="case-enquiry-actions">
              <Link
                to={`/contact?project=${project.id}`}
                className="btn btn-primary"
              >
                Enquire about this project
              </Link>
              <a
                href={gmailCompose(enquirySubject, enquiryBody)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Email directly
              </a>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
