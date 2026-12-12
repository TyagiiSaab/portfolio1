import { useEffect, useRef, type ReactNode } from "react";
import { useMotionEnabled } from "../hooks/useMotion";
import "./Tilt.css";

interface TiltProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees at the element's edge. */
  max?: number;
  /** Add a light that follows the pointer across the surface. */
  glare?: boolean;
}

/**
 * Pointer-tracked 3D tilt. Pure CSS transforms driven by two custom
 * properties, written on rAF so the pointer never blocks paint.
 * Inert on touch devices and under prefers-reduced-motion.
 */
export function Tilt({ children, className = "", max = 5, glare = true }: TiltProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !motion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    let frame = 0;
    let x = 0;
    let y = 0;

    const write = () => {
      frame = 0;
      el.style.setProperty("--tilt-x", `${(-y * max).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(x * max).toFixed(2)}deg`);
      el.style.setProperty("--glare-x", `${((x + 1) * 50).toFixed(1)}%`);
      el.style.setProperty("--glare-y", `${((y + 1) * 50).toFixed(1)}%`);
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (!frame) frame = requestAnimationFrame(write);
    };

    const onLeave = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max, motion]);

  return (
    <div
      ref={ref}
      className={`tilt${glare ? " tilt--glare" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
      {glare && <span className="tilt-light" aria-hidden="true" />}
    </div>
  );
}
