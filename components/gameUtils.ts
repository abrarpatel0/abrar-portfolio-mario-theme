/* ──────────────────────────────────────────────────────────────────────────────
   Shared game utility functions — no React imports, safe to import anywhere
   ────────────────────────────────────────────────────────────────────────────── */

/** Spawn a burst of coin particles at the given viewport coordinates. */
export function spawnCoinBurst(x: number, y: number) {
  const count = 10;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "coin-particle";
    el.textContent = i % 2 === 0 ? "🪙" : "✦";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 40 + Math.random() * 60;
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

/** Show a floating "1UP! Message Sent 🍄" toast in the centre of the viewport. */
export function showOneUpToast() {
  const el = document.createElement("div");
  el.className = "oneup-toast";
  el.innerHTML = "1UP! Message Sent 🍄";
  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

/** Show a slide-in achievement toast at the bottom-right. */
export function showAchievement(text: string) {
  const el = document.createElement("div");
  el.className = "achievement-toast";
  el.innerHTML = `🏆 ${text}`;
  document.body.appendChild(el);
  setTimeout(() => {
    el.classList.add("achievement-out");
    el.addEventListener("animationend", () => el.remove());
  }, 3000);
}

/** Play a pixel-wipe transition overlay. */
export function playPixelTransition() {
  const overlay = document.createElement("div");
  overlay.className = "pixel-transition-overlay";
  document.body.appendChild(overlay);
  overlay.addEventListener("animationend", () => overlay.remove());
}
