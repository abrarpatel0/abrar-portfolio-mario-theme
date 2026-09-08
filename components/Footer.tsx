"use client";

import Link from "next/link";

const YEAR = new Date().getFullYear();

const LINKS = [
  { label: "About",    href: "#about" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative py-10 px-4 border-t-4 border-black"
      style={{ background: "#060918" }}
      role="contentinfo"
    >
      <div className="max-w-4xl mx-auto">
        {/* Ground bricks top */}
        <div className="flex gap-0 mb-8 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-6 border-2 border-black"
              style={{ background: "var(--brick)", minWidth: 0 }}
            />
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="font-pixel text-[0.7rem] text-coin mb-2">ABRAR.DEV</div>
            <p className="font-retro text-base" style={{ color: "var(--text-body)" }}>
              Full-Stack Web Developer<br />MERN Stack · React Native
            </p>
          </div>

          {/* Nav */}
          <div>
            <div className="font-pixel text-[0.5rem] text-white/40 mb-3">WORLDS</div>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        const id = link.href.replace("#", "");
                        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="font-retro text-lg transition-colors hover:text-coin"
                      style={{ color: "var(--text-body)" }}
                    >
                      <span className="text-coin mr-2">▸</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Socials */}
          <div>
            <div className="font-pixel text-[0.5rem] text-white/40 mb-3">CONNECT</div>
            <ul className="space-y-2">
              {[
                { label: "GitHub",   href: "https://github.com/abrarpatel0" },
                { label: "LinkedIn", href: "https://linkedin.com/in/abrar-patel" },
                { label: "Email",    href: "mailto:abrarpatelxr@gmail.com" },
              ].map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-retro text-lg transition-colors hover:text-coin"
                    style={{ color: "var(--text-body)" }}
                  >
                    <span className="text-coin mr-2">▸</span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t-2 border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-pixel text-[0.4rem] text-white/30">
            © {YEAR} ABRAR PATEL · ALL RIGHTS RESERVED
          </p>
          <p className="font-pixel text-[0.4rem] text-white/30">
            BUILT WITH NEXT.JS + TAILWIND CSS 🎮
          </p>
          <p
            className="font-pixel text-[0.4rem] text-coin/50"
            title="Thank you for visiting!"
          >
            THANK YOU FOR PLAYING ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
