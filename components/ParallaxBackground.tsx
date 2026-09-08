"use client";

import { useEffect, useRef } from "react";

interface Cloud {
  id: number;
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  layer: number;
}

const CLOUDS: Cloud[] = [
  { id: 1,  top: 8,  left: 5,   size: 1.0, duration: 28, delay: 0,    layer: 1 },
  { id: 2,  top: 15, left: 35,  size: 1.4, duration: 35, delay: -10,  layer: 2 },
  { id: 3,  top: 6,  left: 65,  size: 0.8, duration: 22, delay: -5,   layer: 1 },
  { id: 4,  top: 20, left: 80,  size: 1.2, duration: 40, delay: -18,  layer: 2 },
  { id: 5,  top: 10, left: 50,  size: 0.9, duration: 30, delay: -8,   layer: 1 },
  { id: 6,  top: 18, left: 15,  size: 1.1, duration: 45, delay: -20,  layer: 2 },
];

function CloudShape({ size, style }: { size: number; style?: React.CSSProperties }) {
  const w = Math.round(50 * size);
  const h = Math.round(30 * size);
  return (
    <svg
      width={w * 2.4}
      height={h * 1.4}
      viewBox="0 0 120 60"
      style={style}
      aria-hidden="true"
    >
      {/* Pixel-art cloud silhouette */}
      <rect x="20" y="30" width="80" height="20" fill="white" />
      <rect x="10" y="20" width="30" height="30" fill="white" />
      <rect x="30" y="10" width="30" height="40" fill="white" />
      <rect x="50" y="15" width="30" height="35" fill="white" />
      <rect x="70" y="20" width="30" height="30" fill="white" />
      {/* Outline pixels */}
      <rect x="20" y="28" width="80" height="2" fill="#d0d8f0" />
      <rect x="10" y="18" width="30" height="2" fill="#d0d8f0" />
    </svg>
  );
}

export default function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => {
      if (!containerRef.current) return;
      const y = window.scrollY;
      const layers = containerRef.current.querySelectorAll<HTMLElement>("[data-layer]");
      layers.forEach((el) => {
        const speed = parseFloat(el.dataset.layer ?? "1") * 0.04;
        el.style.transform = `translateY(${y * speed}px)`;
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {CLOUDS.map((cloud) => (
        <div
          key={cloud.id}
          data-layer={cloud.layer}
          style={{
            position: "absolute",
            top: `${cloud.top}%`,
            left: `${cloud.left}%`,
            opacity: cloud.layer === 1 ? 0.9 : 0.65,
            animation: `cloudMove ${cloud.duration}s linear ${cloud.delay}s infinite`,
          }}
        >
          <CloudShape size={cloud.size} />
        </div>
      ))}

      {/* Ground hills (decorative) */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: 120 }}
      >
        {/* Back hill */}
        <ellipse cx="300" cy="120" rx="250" ry="70" fill="#00a800" opacity="0.3" />
        <ellipse cx="900" cy="120" rx="320" ry="80" fill="#00a800" opacity="0.25" />
        <ellipse cx="1300" cy="120" rx="200" ry="60" fill="#00a800" opacity="0.2" />
        {/* Ground bar */}
        <rect x="0" y="100" width="1440" height="20" fill="#c84c0c" opacity="0.15" />
      </svg>
    </div>
  );
}
