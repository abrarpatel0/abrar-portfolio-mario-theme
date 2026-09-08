"use client";

/**
 * Pixel-art character drawn entirely with CSS box-shadow pixels.
 * No external images — fully original design.
 */

// Each sub-array is [x, y, color]
const BODY_PIXELS = [
  // Hat row (red)
  [1,0,"#D01010"],[2,0,"#D01010"],[3,0,"#D01010"],
  [0,1,"#D01010"],[1,1,"#D01010"],[2,1,"#D01010"],[3,1,"#D01010"],[4,1,"#D01010"],
  // Face row (skin)
  [0,2,"#FABF78"],[1,2,"#FABF78"],[2,2,"#000"],[3,2,"#FABF78"],[4,2,"#FABF78"],
  [0,3,"#FABF78"],[1,3,"#FABF78"],[2,3,"#FABF78"],[3,3,"#FABF78"],[4,3,"#FABF78"],
  // Body (blue overalls)
  [0,4,"#D01010"],[1,4,"#003090"],[2,4,"#003090"],[3,4,"#003090"],[4,4,"#D01010"],
  [0,5,"#FABF78"],[1,5,"#003090"],[2,5,"#003090"],[3,5,"#003090"],[4,5,"#FABF78"],
  // Legs
  [1,6,"#003090"],[2,6,"#003090"],[3,6,"#003090"],
  [1,7,"#003090"],[3,7,"#003090"],
  // Boots
  [0,8,"#8B4513"],[1,8,"#8B4513"],[3,8,"#8B4513"],[4,8,"#8B4513"],
] as const;

const PX = 5; // pixel scale

function buildBoxShadow(pixels: readonly (readonly [number, number, string])[]) {
  return pixels
    .map(([x, y, color]) => `${x * PX}px ${y * PX}px 0 ${PX - 1}px ${color}`)
    .join(", ");
}

export default function PixelCharacter({ className = "" }: { className?: string }) {
  const shadow = buildBoxShadow(BODY_PIXELS);
  const width  = 6 * PX;
  const height = 9 * PX;

  return (
    <div
      className={`animate-runnerBob ${className}`}
      aria-hidden="true"
      title="Pixel art character"
      style={{
        position: "relative",
        width,
        height,
      }}
    >
      {/* The "pixel" is a 1×1 div scaled via box-shadow */}
      <div
        style={{
          width:     PX,
          height:    PX,
          boxShadow: shadow,
          position:  "absolute",
          top:       0,
          left:      0,
        }}
      />
    </div>
  );
}
