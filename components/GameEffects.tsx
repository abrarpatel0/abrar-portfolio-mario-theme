"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { showAchievement, playPixelTransition } from "./gameUtils";

/* ──────────────────────────────────────────────────────────────────────────────
   KONAMI CODE — star power effect
   ────────────────────────────────────────────────────────────────────────────── */
const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

function triggerStarPower() {
  document.documentElement.classList.add("star-power");
  document.documentElement.classList.add("screen-shake");

  // Play a triumphant sound
  try {
    const ctx = new AudioContext();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.3);
    });
  } catch { /* Audio unavailable */ }

  setTimeout(() => {
    document.documentElement.classList.remove("screen-shake");
  }, 600);

  setTimeout(() => {
    document.documentElement.classList.remove("star-power");
  }, 5000);
}

/* ──────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT — side-effect only, renders nothing
   ────────────────────────────────────────────────────────────────────────────── */
export default function GameEffects() {
  const konamiIdx = useRef(0);
  const achieved = useRef<Set<string>>(new Set());
  const [isDark, setIsDark] = useState(false);

  /* ── Konami code listener ── */
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const expected = KONAMI[konamiIdx.current];
    if (e.key.toLowerCase() === expected.toLowerCase()) {
      konamiIdx.current++;
      if (konamiIdx.current === KONAMI.length) {
        triggerStarPower();
        konamiIdx.current = 0;
      }
    } else {
      konamiIdx.current = e.key === "ArrowUp" ? 1 : 0;
    }
  }, []);

  /* ── Achievement observer ── */
  useEffect(() => {
    const SECTION_NAMES: Record<string, string> = {
      hero: "Entered World 1!",
      about: "Scrolled to World 1-2!",
      skills: "Reached World 2 — Power-Ups!",
      projects: "Arrived at World 3 — Project Levels!",
      contact: "Reached World 4 — The Castle!",
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !achieved.current.has(entry.target.id)) {
            achieved.current.add(entry.target.id);
            const name = SECTION_NAMES[entry.target.id];
            if (name && entry.target.id !== "hero") {
              showAchievement(`Achievement Unlocked: ${name}`);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const ids = Object.keys(SECTION_NAMES);
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* ── Keyboard listener ── */
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  /* ── Intercept WorldMapNav clicks for pixel transition ── */
  useEffect(() => {
    const handleNavClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const navBtn = target.closest("nav[aria-label='Main navigation'] button[aria-current], nav[aria-label='Main navigation'] button:not([aria-label='Close menu']):not([aria-label='Open menu']):not([aria-label='Go to top'])");
      if (navBtn && !target.closest("[aria-label='Go to top']")) {
        playPixelTransition();
      }
    };

    document.addEventListener("click", handleNavClick);
    return () => document.removeEventListener("click", handleNavClick);
  }, []);

  /* ── Day/Night toggle ── */
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-theme", next ? "dark" : "");
      return next;
    });
  }, []);

  // Expose toggle globally for WorldMapNav to call
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__toggleTheme = toggleTheme;
    (window as unknown as Record<string, unknown>).__isDark = isDark;
    return () => {
      delete (window as unknown as Record<string, unknown>).__toggleTheme;
    };
  }, [toggleTheme, isDark]);

  return null; // Pure side-effect component
}
