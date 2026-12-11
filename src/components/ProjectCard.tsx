import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { Shot } from "./Shot";
import { StatusBadge } from "./StatusBadge";
import { Tilt } from "./Tilt";
import "./ProjectCard.css";

export function ProjectCard({
  project,
  tilt = false,
}: {
  project: Project;
  tilt?: boolean;
}) {
  const card = (
    <article className="project-card">
      <Link
        to={`/projects/${project.id}`}
        className="project-card-shot"
        aria-label={`View the ${project.name} case study`}
      >
        <Shot
          shot={project.screenshots[0]}
          projectName={project.name}
          letter={project.accentLetter}
        />
      </Link>
      <div className="project-card-body">
        <div className="project-card-top">
          <p className="project-card-category">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="project-card-title">
          <Link to={`/projects/${project.id}`}>{project.name}</Link>
        </h3>
        <p className="project-card-desc">{project.tagline}</p>
        <Link to={`/projects/${project.id}`} className="project-card-link">
          View Project
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );

  if (!tilt) return card;
  return <Tilt className="project-card-tilt">{card}</Tilt>;
}
