import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useMotionEnabled } from "../hooks/useMotion";

interface RevealProps {
  children: ReactNode;
  /** Stagger step for cascades — maps to --reveal-delay. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
}

/**
 * Scroll reveal — Fade in + Slide in (16px) via IntersectionObserver.
 * Renders visible immediately when the observer is unavailable or when
 * motion is switched off (system preference or the site switch).
 */
export function Reveal({ children, delay = 0, as = "div", className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!motion || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [motion]);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
