import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { useMotionEnabled } from "../hooks/useMotion";
import { Shot } from "./Shot";
import "./BrowserFrame.css";

const AUTOPLAY_MS = 6000;

/**
 * Hero browser-frame composition. Crossfade between project previews
 * with minimal dot + arrow controls. Autoplay pauses on hover, focus
 * or reduced-motion preference.
 */
export function BrowserFrame() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);
  const motion = useMotionEnabled();

  const go = useCallback((next: number) => {
    setIndex((next + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    if (paused || !motion) return;
    timer.current = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused, motion, go]);

  const active = projects[index];

  return (
    <div
      className="browser"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{active.name} — preview</span>
      </div>

      <div className="browser-stage">
        {projects.map((p, i) => {
          // Only the active preview and its two neighbours mount an image,
          // so the hero does not fetch every project screenshot up front.
          const distance = Math.min(
            Math.abs(i - index),
            projects.length - Math.abs(i - index),
          );
          const near = distance <= 1;
          return (
            <div
              key={p.id}
              className={`browser-slide${i === index ? " active" : ""}`}
              aria-hidden={i !== index}
            >
              {near && (
                <Shot
                  shot={p.screenshots[0]}
                  projectName={p.name}
                  letter={p.accentLetter}
                  priority={i === index}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="browser-controls">
        <div className="browser-dots-nav" role="tablist" aria-label="Choose a project preview">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${p.name}`}
              className={`browser-dot${i === index ? " active" : ""}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="browser-arrows">
          <button
            type="button"
            className="browser-arrow"
            onClick={() => go(index - 1)}
            aria-label="Previous project preview"
          >
            ←
          </button>
          <span className="browser-count" aria-live="polite">
            {index + 1} / {projects.length}
          </span>
          <button
            type="button"
            className="browser-arrow"
            onClick={() => go(index + 1)}
            aria-label="Next project preview"
          >
            →
          </button>
        </div>
      </div>

      <Link to={`/projects/${active.id}`} className="browser-caption">
        <span>
          <strong>{active.name}</strong>
          <span className="browser-caption-cat">{active.category}</span>
        </span>
        <span className="browser-caption-link" aria-hidden="true">
          View →
        </span>
      </Link>
    </div>
  );
}
