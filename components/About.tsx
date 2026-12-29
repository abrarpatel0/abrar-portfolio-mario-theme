"use client";

const EDUCATION = [
  {
    degree: "MSc IT",
    institution: "GLS University, Ahmedabad",
    period: "2025 – 2027 (Expected)",
    note: "Final-year student · Full-Stack Development (2026–2027 session)",
    icon: "🎓",
  },
  {
    degree: "BCA",
    institution: "Silver Oak University",
    period: "2021 – 2024",
    note: "CGPA 8.39 · First Class with Distinction",
    icon: "📜",
  },
];

const BIO_POINTS = [
  {
    icon: "🎓",
    text: "Final-year MSc IT student specializing in Full-Stack Development (GLS University, Ahmedabad).",
  },
  {
    icon: "⚡",
    text: "Builds full-stack web apps with the MERN Stack (MongoDB, Express.js, React, Node.js), plus Appwrite and Firebase.",
  },
  {
    icon: "🗄️",
    text: "Works with both NoSQL and relational databases — MongoDB, PostgreSQL, Firebase Firestore, and SQL.",
  },
  {
    icon: "📱",
    text: "Also builds cross-platform mobile apps with React Native (Expo) and Flutter.",
  },
  {
    icon: "🔍",
    text: "Seeking MERN Stack, Full-Stack, and Software Development internships or entry-level roles.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 px-4"
      style={{ background: "linear-gradient(180deg, #4a7ee0 0%, #2a5ab0 100%)" }}
      aria-label="About — World 1-2"
    >
      {/* Pipe divider top */}
      <div className="absolute top-0 left-0 right-0 h-8 ground-pattern border-b-4 border-black" aria-hidden="true" />

      <div className="max-w-5xl mx-auto pt-10">
        {/* World label */}
        <div className="world-label text-center mb-10">
          ▶ WORLD 1-2 · ABOUT ◀
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* ─ Bio Card ─ */}
          <div>
            <div
              className="border-4 border-black p-6"
              style={{ background: "rgba(0,0,0,0.55)", boxShadow: "6px 6px 0 0 #000" }}
            >
              <h2 className="font-pixel text-[0.75rem] text-coin mb-6 leading-relaxed">
                PLAYER PROFILE
              </h2>

              <ul className="space-y-4">
                {BIO_POINTS.map((pt, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="coin-icon text-xl flex-shrink-0 mt-0.5">{pt.icon}</span>
                    <p className="font-retro text-lg leading-snug" style={{ color: "var(--text-body)" }}>
                      {pt.text}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 mt-6 border-t-2 border-white/20 pt-4">
                {[
                  { label: "STACK", value: "MERN" },
                  { label: "MOBILE", value: "RN / EXPO" },
                  { label: "STATUS", value: "OPEN" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-pixel text-[0.38rem] text-white/50 mb-1">{stat.label}</div>
                    <div
                      className="font-pixel text-[0.45rem] px-1 py-1"
                      style={{ background: "var(--coin)", color: "#000", border: "2px solid #000" }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─ Education Timeline ─ */}
          <div>
            <h2 className="font-pixel text-[0.75rem] text-coin mb-6 text-center md:text-left">
              LEVEL HISTORY
            </h2>

            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-6 top-4 bottom-4 w-1 border-r-4 border-dashed border-coin/50"
                aria-hidden="true"
              />

              <div className="space-y-6 pl-16">
                {EDUCATION.map((edu, i) => (
                  <div key={i} className="relative">
                    {/* Node */}
                    <div
                      className="absolute -left-10 top-2 w-8 h-8 flex items-center justify-center border-4 border-black font-pixel text-sm"
                      style={{ background: "var(--coin)" }}
                      aria-hidden="true"
                    >
                      {edu.icon}
                    </div>

                    <div
                      className="border-4 border-black p-4 card-hover"
                      style={{
                        background: "rgba(0,0,0,0.5)",
                        boxShadow: "4px 4px 0 0 #000",
                      }}
                    >
                      <div className="font-pixel text-[0.6rem] text-coin mb-1">
                        {edu.degree}
                      </div>
                      <div
                        className="font-retro text-lg mb-1"
                        style={{ color: "var(--text-body)" }}
                      >
                        {edu.institution}
                      </div>
                      <div className="font-pixel text-[0.45rem] text-white/50 mb-1">
                        {edu.period}
                      </div>
                      <div
                        className="font-retro text-base"
                        style={{ color: "var(--pipe-light)" }}
                      >
                        {edu.note}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Future node */}
                <div className="relative">
                  <div
                    className="absolute -left-10 top-2 w-8 h-8 flex items-center justify-center border-4 border-coin/40 font-pixel text-sm"
                    style={{ background: "rgba(0,0,0,0.4)" }}
                    aria-hidden="true"
                  >
                    ★
                  </div>
                  <div
                    className="border-4 border-dashed border-coin/30 p-4"
                    style={{ background: "rgba(0,0,0,0.25)" }}
                  >
                    <div className="font-pixel text-[0.5rem] text-coin/60">NEXT LEVEL...</div>
                    <div
                      className="font-retro text-lg"
                      style={{ color: "var(--text-body)" }}
                    >
                      Full-Stack Developer Role
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ground at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-8 ground-pattern border-t-4 border-black" aria-hidden="true" />
    </section>
  );
}
