import { useCallback, useEffect, useState } from "react";

export type MotionChoice = "auto" | "on" | "off";

const STORAGE_KEY = "vt-motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const EVENT = "vt:motion";

function readChoice(): MotionChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "on" || stored === "off") return stored;
  } catch {
    /* storage unavailable — follow the system preference */
  }
  return "auto";
}

/** True when movement is currently allowed. Reads the attribute the inline
 *  bootstrap script (and useMotion) writes, so it matches CSS exactly. */
export function motionAllowed(): boolean {
  const forced = document.documentElement.dataset.motion;
  if (forced === "on") return true;
  if (forced === "off") return false;
  return !window.matchMedia(QUERY).matches;
}

/**
 * Site-level motion preference. Defaults to the OS setting, and lets the
 * visitor override it either way — the switch for "animations are off on
 * this machine but I still want them" and for disabling them deliberately.
 */
export function useMotion() {
  const [choice, setChoice] = useState<MotionChoice>(readChoice);
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia(QUERY).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = () => setSystemReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const resolved =
      choice === "auto" ? (systemReduced ? "off" : "on") : choice;
    document.documentElement.dataset.motion = resolved;
    try {
      if (choice === "auto") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      /* storage unavailable — preference still applies for this visit */
    }
    window.dispatchEvent(new Event(EVENT));
  }, [choice, systemReduced]);

  const motion = choice === "on" || (choice === "auto" && !systemReduced);

  const setMotion = useCallback((next: boolean) => {
    setChoice(next ? "on" : "off");
  }, []);

  const useSystem = useCallback(() => setChoice("auto"), []);

  return { motion, choice, systemReduced, setMotion, useSystem };
}

/** Reactive read of the current motion state for components that animate. */
export function useMotionEnabled() {
  const [enabled, setEnabled] = useState(motionAllowed);

  useEffect(() => {
    const update = () => setEnabled(motionAllowed());
    window.addEventListener(EVENT, update);
    const mq = window.matchMedia(QUERY);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener(EVENT, update);
      mq.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}
