"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Plays an 8-bit "coin collect" tone via Web Audio API.
 * Square wave: C5 (523 Hz) → E5 (659 Hz), 150 ms total.
 */
function playPixelCoin() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "square";
    osc.frequency.setValueAtTime(523, ctx.currentTime);       // C5
    osc.frequency.setValueAtTime(659, ctx.currentTime + 0.07); // E5

    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // Audio not available — silently ignore
  }
}

interface SoundToggleProps {
  className?: string;
}

export default function SoundToggle({ className = "" }: SoundToggleProps) {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    if (next) playPixelCoin();
  }, []);

  // Expose globally so other components can trigger coin sound
  useEffect(() => {
    const win = window as unknown as Record<string, unknown>;
    win.__playCoin = () => {
      if (enabledRef.current) playPixelCoin();
    };
    return () => {
      delete win.__playCoin;
    };
  }, []);

  return (
    <button
      onClick={toggle}
      title={enabled ? "Mute 8-bit sounds" : "Enable 8-bit sounds (off by default)"}
      aria-label={enabled ? "Mute sounds" : "Enable sounds"}
      aria-pressed={enabled}
      className={`pixel-btn ${enabled ? "pixel-btn-gold" : "pixel-btn-green"} text-[0.55rem] !py-1.5 !px-3 ${className}`}
    >
      {enabled ? "🔊 SFX ON" : "🔇 SFX OFF"}
    </button>
  );
}

/** Call this from any component to play the coin sound (respects toggle) */
export function triggerCoin() {
  if (typeof window !== "undefined") {
    const fn = (window as unknown as Record<string, unknown>).__playCoin;
    if (typeof fn === "function") (fn as () => void)();
  }
}
