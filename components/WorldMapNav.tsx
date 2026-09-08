"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const NAV_ITEMS = [
  { id: "hero",     label: "1-1 START",  icon: "⭐", world: "World 1" },
  { id: "about",    label: "1-2 ABOUT",  icon: "📖", world: "World 1" },
  { id: "skills",   label: "2-1 SKILLS", icon: "🍄", world: "World 2" },
  { id: "projects", label: "3-1 LEVELS", icon: "❓", world: "World 3" },
  { id: "contact",  label: "4-1 CASTLE", icon: "🏰", world: "World 4" },
];

export default function WorldMapNav() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lives] = useState(3);
  const [score, setScore] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const scoreRef = useRef(0);

  /* ── Timer HUD — decorative countdown ── */
  const [timer, setTimer] = useState(400);
  useEffect(() => {
    const iv = setInterval(() => {
      setTimer((t) => (t <= 0 ? 400 : t - 1));
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      // Tick score up as user scrolls
      const newScore = Math.floor(window.scrollY / 10) * 100;
      if (newScore !== scoreRef.current) {
        scoreRef.current = newScore;
        setScore(newScore);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-theme", next ? "dark" : "");
      return next;
    });
  }, []);

  return (
    <nav
      className={`hud-bar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-[0_4px_0_0_#000]" : ""
      }`}
      aria-label="Main navigation"
    >
      {/* ── HUD Top Row ── */}
      <div className="flex items-center justify-between px-4 py-2 border-b-2 border-black/30">
        {/* Left: Lives */}
        <div className="flex items-center gap-2">
          <span className="text-red-400" aria-label="Lives">
            {"♥ ".repeat(lives).trim()}
          </span>
          <span className="text-xs opacity-70">× {lives}</span>
        </div>

        {/* Centre: Logo + Theme toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("hero")}
            className="font-pixel text-[0.5rem] text-coin hover:text-white transition-colors"
            aria-label="Go to top"
          >
            ABRAR.DEV
          </button>
          <button
            onClick={toggleTheme}
            className="text-lg hover:scale-125 transition-transform"
            title={isDark ? "Switch to day mode" : "Switch to night mode"}
            aria-label={isDark ? "Switch to day mode" : "Switch to night mode"}
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Right: Score + Timer */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[0.45rem] text-white/50 font-pixel">SCORE</span>
            <span className="text-coin font-pixel text-[0.5rem]">
              {String(score).padStart(7, "0")}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[0.45rem] text-white/50 font-pixel">TIME</span>
            <span className="text-coin font-pixel text-[0.5rem]">
              {String(timer).padStart(3, "0")}
            </span>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col gap-1 p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-5 h-0.5 bg-coin transition-all ${
              menuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-coin transition-all ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-coin transition-all ${
              menuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* ── Level Select Row (desktop) ── */}
      <div className="hidden sm:flex items-center justify-center gap-1 px-4 py-1.5">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`px-3 py-1 text-[0.5rem] font-pixel transition-all duration-150 border-2 border-transparent
              ${
                active === item.id
                  ? "bg-coin text-black border-black shadow-[0_2px_0_0_#000]"
                  : "text-white/70 hover:text-coin hover:border-coin/40"
              }`}
            aria-current={active === item.id ? "page" : undefined}
          >
            <span className="mr-1">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="sm:hidden bg-hud border-t-2 border-black/30 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex items-center gap-3 px-6 py-3 text-left font-pixel text-[0.55rem] border-b border-white/10 transition-colors
                ${active === item.id ? "bg-coin/20 text-coin" : "text-white hover:text-coin"}`}
              aria-current={active === item.id ? "page" : undefined}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
