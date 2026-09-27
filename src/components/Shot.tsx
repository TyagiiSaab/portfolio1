import type { ProjectScreenshot } from "../data/projects";
import "./Shot.css";

/**
 * Project preview image. While real screenshots are unavailable,
 * renders a clearly labelled placeholder panel — never a fake mockup.
 */
export function Shot({
  shot,
  projectName,
  letter,
  ratio = "16 / 10",
}: {
  shot: ProjectScreenshot;
  projectName: string;
  letter: string;
  ratio?: string;
}) {
  if (shot.kind === "image" && shot.src) {
    return (
      <div className="shot" style={{ aspectRatio: ratio }}>
        <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div
      className="shot shot-placeholder"
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={shot.alt}
    >
      <span className="shot-letter" aria-hidden="true">
        {letter}
      </span>
      <span className="shot-meta">
        <span className="shot-title">{projectName}</span>
        <span className="shot-note">Screenshot placeholder — real preview coming soon</span>
      </span>
      <span className="shot-grid" aria-hidden="true" />
    </div>
  );
}
