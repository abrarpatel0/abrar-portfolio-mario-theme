"use client";

import { triggerCoin } from "./SoundToggle";

const TECH_GROUPS = [
  {
    world: "WORLD 2-1",
    label: "FRONTEND",
    icon: "🖥️",
    color: "#5c94fc",
    techs: [
      { name: "React",       icon: "⚛️",  level: 3 },
      { name: "JavaScript",  icon: "🟨",  level: 4 },
      { name: "HTML",        icon: "🌐",  level: 4 },
      { name: "CSS",         icon: "🎨",  level: 4 },
      { name: "Tailwind",    icon: "💨",  level: 4 },
    ],
  },
  {
    world: "WORLD 2-2",
    label: "BACKEND",
    icon: "⚙️",
    color: "#d45500",
    techs: [
      { name: "Node.js",    icon: "🟢",  level: 3 },
      { name: "Express.js", icon: "🚂",  level: 3 },
      { name: "Appwrite",   icon: "🔐",  level: 3 },
      { name: "Python",     icon: "🐍",  level: 3 },
      { name: "Django",     icon: "🦄",  level: 2 },
    ],
  },
  {
    world: "WORLD 2-3",
    label: "DATABASES",
    icon: "🗄️",
    color: "#00a800",
    techs: [
      { name: "MongoDB",    icon: "🍃",  level: 3 },
      { name: "PostgreSQL", icon: "🐘",  level: 2 },
      { name: "Firebase",   icon: "🔥",  level: 4 },
      { name: "SQL",        icon: "📊",  level: 4 },
    ],
  },
  {
    world: "WORLD 2-4",
    label: "MOBILE",
    icon: "📱",
    color: "#fbd000",
    textColor: "#000",
    techs: [
      { name: "React Native", icon: "📲", level: 3 },
      { name: "Expo",         icon: "🧭", level: 4 },
      { name: "Flutter",      icon: "🦋", level: 2 },
    ],
  },
  {
    world: "WORLD 2-5",
    label: "TOOLS",
    icon: "🔧",
    color: "#9b59b6",
    techs: [
      { name: "Git",    icon: "🌿", level: 4 },
      { name: "GitHub", icon: "🐙", level: 4 },
      { name: "Figma",  icon: "🎭", level: 3 },
    ],
  },
];

function LevelBar({ level, max = 5 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1 mt-1" role="meter" aria-valuenow={level} aria-valuemax={max} aria-label={`Skill level ${level} of ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className="w-3 h-3 border-2 border-black"
          style={{ background: i < level ? "var(--coin)" : "rgba(0,0,0,0.4)" }}
        />
      ))}
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      id="skills"
      className="relative py-20 px-4"
      style={{ background: "linear-gradient(180deg, #1a1a3a 0%, #0a0e27 100%)" }}
      aria-label="Skills — World 2"
    >
      <div className="absolute top-0 left-0 right-0 h-8 ground-pattern border-b-4 border-black" aria-hidden="true" />

      <div className="max-w-6xl mx-auto pt-10">
        <div className="world-label text-center mb-4">
          ▶ WORLD 2 · POWER-UPS ◀
        </div>
        <p className="font-retro text-center text-xl mb-12" style={{ color: "var(--text-body)" }}>
          Collect all power-ups to unlock the full stack! 🍄
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.label}
              className="border-4 border-black card-hover"
              style={{
                background: "rgba(0,0,0,0.6)",
                boxShadow: "6px 6px 0 0 #000",
              }}
            >
              {/* Group header */}
              <div
                className="flex items-center gap-3 px-4 py-3 border-b-4 border-black"
                style={{ background: group.color }}
              >
                <span className="text-xl">{group.icon}</span>
                <div>
                  <div className="font-pixel text-[0.45rem] opacity-70" style={{ color: group.textColor ?? "#fff" }}>
                    {group.world}
                  </div>
                  <div className="font-pixel text-[0.6rem]" style={{ color: group.textColor ?? "#fff" }}>
                    {group.label}
                  </div>
                </div>
              </div>

              {/* Tech items */}
              <ul className="p-4 space-y-3">
                {group.techs.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex items-center justify-between cursor-pointer hover:bg-white/5 px-2 py-1 rounded transition-colors"
                    onClick={triggerCoin}
                    aria-label={`${tech.name}, skill level ${tech.level} of 5`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{tech.icon}</span>
                      <span className="font-retro text-lg" style={{ color: "var(--text-body)" }}>
                        {tech.name}
                      </span>
                    </div>
                    <LevelBar level={tech.level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-10 flex justify-center items-center gap-4 flex-wrap">
          <span className="font-pixel text-[0.45rem] text-white/50">SKILL LEVEL:</span>
          {[
            { label: "BASIC",   n: 1 },
            { label: "LEARNING", n: 2 },
            { label: "GOOD",    n: 3 },
            { label: "SKILLED", n: 4 },
            { label: "EXPERT",  n: 5 },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 border border-black"
                    style={{ background: i < l.n ? "var(--coin)" : "rgba(255,255,255,0.15)" }}
                  />
                ))}
              </div>
              <span className="font-pixel text-[0.38rem] text-white/50">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 ground-pattern border-t-4 border-black" aria-hidden="true" />
    </section>
  );
}
