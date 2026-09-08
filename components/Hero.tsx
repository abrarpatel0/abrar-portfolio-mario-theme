"use client";

import Link from "next/link";
import PixelCharacter from "./PixelCharacter";
import SoundToggle from "./SoundToggle";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/abrarpatel0",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
          0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
          -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66
          .07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15
          -.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0
          1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82
          1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01
          1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/abrar-patel",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037
          -1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046
          c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337
          7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782
          13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542
          C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729
          C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:abrarpatelxr@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9
          2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-4 overflow-hidden"
      aria-label="Hero section — World 1-1"
    >
      {/* World label */}
      <div className="world-label mb-6 text-center tracking-widest">
        ▶ WORLD 1-1 · START ◀
      </div>

      {/* Character + Name row */}
      <div className="flex flex-col sm:flex-row items-center gap-8 mb-6">
        {/* Pixel character */}
        <div className="flex flex-col items-center gap-2">
          <PixelCharacter />
          <span className="font-pixel text-[0.38rem] text-coin/80">PLAYER 1</span>
        </div>

        {/* Main heading */}
        <div className="text-center sm:text-left">
          <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl leading-tight mb-3"
              style={{ color: "var(--coin)", textShadow: "4px 4px 0 #000, -2px -2px 0 #000" }}>
            ABRAR
            <br />
            PATEL
          </h1>
          <p className="font-pixel text-[0.6rem] sm:text-[0.7rem] text-white leading-relaxed"
             style={{ textShadow: "2px 2px 0 #000" }}>
            FULL-STACK WEB DEVELOPER
            <br />
            <span className="text-pipe-light">MERN STACK</span>
          </p>
        </div>
      </div>

      {/* Tagline */}
      <p className="font-retro text-lg sm:text-xl text-center max-w-xl mb-8 px-4 leading-relaxed"
         style={{ color: "var(--text-body)", textShadow: "1px 1px 0 #000" }}>
        MSc IT student passionate about building modern, scalable,
        and user-focused web applications. Let&apos;s power up your next project! 🍄
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="pixel-btn pixel-btn-red"
          aria-label="View Projects"
        >
          ❓ VIEW PROJECTS
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="pixel-btn pixel-btn-green"
          aria-label="Contact Me"
        >
          🏰 CONTACT ME
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn pixel-btn-gold"
          aria-label="Download Resume"
        >
          📜 RESUME
        </a>
      </div>

      {/* Socials */}
      <div className="flex items-center gap-6 mb-8">
        {SOCIALS.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={s.label}
            className="text-white hover:text-coin transition-colors duration-200
                       flex items-center gap-1 font-pixel text-[0.5rem] hover:scale-110 transform"
          >
            {s.icon}
          </Link>
        ))}
      </div>

      {/* Sound toggle */}
      <div className="flex justify-center">
        <SoundToggle />
      </div>

      {/* Ground bricks at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-10 ground-pattern border-t-4 border-black"
        aria-hidden="true"
      />

      {/* Floating ? blocks decoration */}
      <div className="absolute top-32 left-8 hidden md:block" aria-hidden="true">
        <div className="question-block w-10 h-10 flex items-center justify-center font-pixel text-black text-sm">
          ?
        </div>
      </div>
      <div className="absolute top-48 right-12 hidden md:block" aria-hidden="true">
        <div className="question-block w-10 h-10 flex items-center justify-center font-pixel text-black text-sm">
          ?
        </div>
      </div>
      <div className="absolute top-36 right-32 hidden lg:block" aria-hidden="true">
        <div className="question-block w-10 h-10 flex items-center justify-center font-pixel text-black text-sm">
          ?
        </div>
      </div>

      {/* Pipes decoration */}
      <div
        className="absolute bottom-10 right-10 hidden lg:flex flex-col items-center"
        aria-hidden="true"
      >
        {/* Pipe cap */}
        <div className="w-14 h-5 bg-pipe border-4 border-black border-b-0 relative">
          <div className="absolute top-1 left-2 w-2 h-full bg-pipe-light opacity-50" />
        </div>
        {/* Pipe body */}
        <div className="w-10 h-16 bg-pipe border-4 border-black border-t-0 relative">
          <div className="absolute top-0 left-1 w-2 h-full bg-pipe-light opacity-50" />
        </div>
      </div>

      <div
        className="absolute bottom-10 left-16 hidden lg:flex flex-col items-center"
        aria-hidden="true"
      >
        <div className="w-12 h-5 bg-pipe border-4 border-black border-b-0 relative">
          <div className="absolute top-1 left-2 w-2 h-full bg-pipe-light opacity-50" />
        </div>
        <div className="w-8 h-10 bg-pipe border-4 border-black border-t-0 relative">
          <div className="absolute top-0 left-1 w-2 h-full bg-pipe-light opacity-50" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 font-pixel text-[0.4rem] text-white/60 animate-bounce text-center">
        SCROLL DOWN ▼
      </div>
    </section>
  );
}
