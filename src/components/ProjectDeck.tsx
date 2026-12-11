import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { Shot } from "./Shot";
import { StatusBadge } from "./StatusBadge";
import "./ProjectDeck.css";

/**
 * A stacked deck of project cards. The top card is the case-study link;
 * the cards behind it peek out and bring themselves forward when clicked.
 * Cards are positioned purely with transform custom properties, so the
 * whole deck animates on the compositor.
 */
export function ProjectDeck({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  // Without IntersectionObserver the deck is simply visible; no effect needed.
  const [shown, setShown] = useState(() => typeof IntersectionObserver === "undefined");
  const ref = useRef<HTMLDivElement | null>(null);
  const count = projects.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (delta: number) => setActive((current) => (current + delta + count) % count);

  return (
    <div
      ref={ref}
      className={`deck${shown ? " is-shown" : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
      }}
    >
      <div className="deck-stage">
        {projects.map((project, index) => {
          const position = (index - active + count) % count;
          const top = position === 0;
          return (
            <article
              key={project.id}
              className="deck-card"
              data-top={top ? "true" : "false"}
              aria-hidden={!top}
              style={
                {
                  "--pos": position,
                  zIndex: count - position,
                } as CSSProperties
              }
              onClick={top ? undefined : () => setActive(index)}
            >
              <Shot
                shot={project.screenshots[0]}
                projectName={project.name}
                letter={project.accentLetter}
                ratio="16 / 9"
              />
              <div className="deck-body">
                <div className="deck-meta">
                  <p>{project.category}</p>
                  <StatusBadge status={project.status} />
                </div>
                <h3>{project.name}</h3>
                <p className="deck-tagline">{project.tagline}</p>
                <span className="deck-cta">
                  View project
                  <span aria-hidden="true">→</span>
                </span>
              </div>
              {top && (
                <Link
                  to={`/projects/${project.id}`}
                  className="deck-hit"
                  aria-label={`View the ${project.name} case study`}
                />
              )}
            </article>
          );
        })}
      </div>

      <div className="deck-controls">
        <div className="deck-arrows">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project">
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next project">
            →
          </button>
        </div>
        <p className="deck-count" aria-live="polite">
          <span>{String(active + 1).padStart(2, "0")}</span> /{" "}
          {String(count).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
