import { useState } from "react";
import type { ProjectScreenshot } from "../data/projects";
import "./Shot.css";

/**
 * Project preview image. Real screenshots are captured into public/shots/
 * by `npm run shots` (see scripts/capture.mjs). If a shot is missing or
 * fails to load, renders a clearly labelled placeholder panel — never a
 * fake mockup.
 */
export function Shot({
  shot,
  projectName,
  letter,
  ratio = "16 / 10",
  priority = false,
}: {
  shot: ProjectScreenshot;
  projectName: string;
  letter: string;
  ratio?: string;
  /** Load immediately — use only for the first image above the fold. */
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const src = shot.src ? `${import.meta.env.BASE_URL}${shot.src}` : undefined;
  const src2x = src?.replace(/\.webp$/, "@2x.webp");
  const showPlaceholder = shot.kind !== "image" || !src || failed;

  if (showPlaceholder) {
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

  const img = (
    <img
      src={src}
      srcSet={src2x ? `${src} 1x, ${src2x} 2x` : undefined}
      alt={shot.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );

  // A tall phone capture is presented in a frame so the wide slot does
  // not crop it down to its top slice.
  if (shot.device === "mobile") {
    return (
      <div className="shot shot-mobile" style={{ aspectRatio: ratio }}>
        <div className="phone">{img}</div>
      </div>
    );
  }

  return (
    <div className="shot" style={{ aspectRatio: ratio }}>
      {img}
    </div>
  );
}
