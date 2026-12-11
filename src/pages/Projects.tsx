import { useMemo, useState } from "react";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import { Reveal } from "../components/Reveal";
import { ProjectCard } from "../components/ProjectCard";
import "./Projects.css";

export function Projects() {
  usePageMeta(
    "Projects — Vashu Tyagi",
    `${projects.length} website projects across real estate, hospitality, education, healthcare and more. Filter by category and open each case study.`,
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="container page">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Projects</p>
          <h1>Work designed around real business needs</h1>
          <p className="lead">
            {projects.length} website projects, each shaped for a different kind of
            business. Open any project for the full case study.
          </p>
        </header>
      </Reveal>

      <Reveal delay={120}>
        <div
          className="filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter${c === active ? " active" : ""}`}
              aria-pressed={c === active}
              onClick={() => setActive(c)}
            >
              {c === "All" ? "All projects" : c}
            </button>
          ))}
        </div>
      </Reveal>

      <h2 className="sr-only">Project list</h2>
      <p className="sr-only" aria-live="polite">
        {visible.length} of {projects.length} projects shown.
      </p>
      <div className="work-grid">
        {visible.map((p) => (
          <ProjectCard key={`${active}-${p.id}`} project={p} tilt />
        ))}
      </div>
    </div>
  );
}
