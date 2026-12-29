"use client";

import { triggerCoin } from "./SoundToggle";

const TECH_GROUPS = [
  {
    world: "WORLD 2-1",
    label: "FRONTEND",
    icon: "🖥️",
    color: "#5c94fc",
    techs: [
      { name: "React",      icon: "⚛️" },
      { name: "JavaScript", icon: "🟨" },
      { name: "HTML",       icon: "🌐" },
      { name: "CSS",        icon: "🎨" },
      { name: "Tailwind",   icon: "💨" },
    ],
  },
  {
    world: "WORLD 2-2",
    label: "BACKEND",
    icon: "⚙️",
    color: "#d45500",
    techs: [
      { name: "Node.js",    icon: "🟢" },
      { name: "Express.js", icon: "🚂" },
      { name: "Appwrite",   icon: "🔐" },
      { name: "Python",     icon: "🐍" },
      { name: "Django",     icon: "🦄" },
    ],
  },
  {
    world: "WORLD 2-3",
    label: "DATABASES",
    icon: "🗄️",
    color: "#00a800",
    techs: [
      { name: "MongoDB",    icon: "🍃" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "Firebase",   icon: "🔥" },
      { name: "SQL",        icon: "📊" },
    ],
  },
  {
    world: "WORLD 2-4",
    label: "MOBILE",
    icon: "📱",
    color: "#fbd000",
    textColor: "#000",
    techs: [
      { name: "React Native", icon: "📲" },
      { name: "Expo",         icon: "🧭" },
      { name: "Flutter",      icon: "🦋" },
    ],
  },
  {
    world: "WORLD 2-5",
    label: "TOOLS",
    icon: "🔧",
    color: "#9b59b6",
    techs: [
      { name: "Git",    icon: "🌿" },
      { name: "GitHub", icon: "🐙" },
      { name: "Figma",  icon: "🎭" },
    ],
  },
];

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
          Core technologies and tools used across web, backend, and mobile projects. 🍄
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
              <ul className="p-4 flex flex-wrap gap-2.5">
                {group.techs.map((tech) => (
                  <li key={tech.name}>
                    <button
                      type="button"
                      onClick={triggerCoin}
                      className="flex items-center gap-2 px-3 py-1.5 border-2 border-coin/60 bg-black/40 hover:bg-coin/20 hover:border-coin transition-colors cursor-pointer"
                    >
                      <span className="text-base" aria-hidden="true">{tech.icon}</span>
                      <span className="font-retro text-lg" style={{ color: "var(--text-body)" }}>
                        {tech.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 ground-pattern border-t-4 border-black" aria-hidden="true" />
    </section>
  );
}
