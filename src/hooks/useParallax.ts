import { useEffect, type RefObject } from "react";
import { useMotionEnabled } from "./useMotion";

/**
 * Scroll parallax for a single element. Writes --parallax-y on rAF from
 * window.scrollY, so the element drifts slower than the page.
 * Inert when motion is switched off.
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  options: { strength?: number; max?: number } = {},
) {
  const { strength = 0.1, max = 64 } = options;
  const motion = useMotionEnabled();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!motion) {
      el.style.removeProperty("--parallax-y");
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = Math.min(window.scrollY * strength, max);
      el.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [ref, strength, max, motion]);
}
