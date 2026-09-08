"use client";

import { useState } from "react";
import ProjectCard, { Project } from "./ProjectCard";

const FEATURED: Project[] = [
  {
    id: "frameshift",
    title: "FrameShift",
    tagline: "AI-powered Django → Flask migration engine",
    description:
      "Capstone project (Frontend Lead). Automatically converts Django projects into lightweight Flask architectures using Python AST-based code conversion, verified by Gemini AI. Features GitHub OAuth (Passport.js), WebSocket real-time progress tracking, and Neon PostgreSQL for project storage.",
    techs: ["Python", "AST", "Gemini AI", "Flask", "Django", "WebSocket", "PostgreSQL", "OAuth"],
    github: "https://github.com/abrarpatel0/frameshift-client2",
    githubServer: "https://github.com/abrarpatel0/frameshift-server2",
    demo: undefined,   // TODO: add link
    featured: true,
    level: "3-1 · CAPSTONE",
  },
  {
    id: "auction",
    title: "Online Auction System",
    tagline: "Real-time bidding platform with live updates",
    description:
      "Full-stack auction platform with React.js + Tailwind CSS frontend, Firebase Firestore for real-time data and authentication, and Appwrite for image storage. Features live bidding, auction listings, bid history, and email notifications on auction close.",
    techs: ["React", "Tailwind", "Firebase", "Appwrite", "Firestore"],
    github: "https://github.com/abrarpatel0/online-auction-web-app",
    demo: undefined,   // TODO: add link
    featured: true,
    level: "3-2 · FULL-STACK",
  },
  {
    id: "twitter-clone",
    title: "X (Twitter) Clone",
    tagline: "Full-stack social platform with 3 original UX innovations",
    description:
      "Social media platform replicating core X functionality: real-time DMs, tweet feed, auth, and cloud storage. Adds three original UX improvements from user research: LLM-powered swipe-to-react emoji suggestions, accidental-call prevention dialogs, and cloud-based tweet draft sync via Firestore.",
    techs: ["React", "Firebase", "Firestore", "LLM", "Real-time DMs"],
    github: undefined, // TODO: add link
    demo: undefined,   // TODO: add link
    featured: true,
    level: "3-3 · SOCIAL",
  },
  {
    id: "stock-predictor",
    title: "Stock Price Predictor",
    tagline: "ML-powered stock forecasting with trend visualisation",
    description:
      "Python/ML project forecasting stock prices using Linear Regression trained on historical data. Uses Pandas for data handling, Seaborn & Matplotlib for interactive trend visualisations, and Scikit-learn for model training and evaluation.",
    techs: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn", "ML"],
    github: "https://github.com/abrarpatel0/STOCK-PRICE-PREDICTOR",
    demo: undefined,   // TODO: add link
    featured: true,
    level: "3-4 · ML",
  },
  {
    id: "caretherapy",
    title: "CareTherapy",
    tagline: "Clinic management mobile app with full patient workflows",
    description:
      "Mobile app built with Expo Router v3, Firebase JS SDK v10, and React Query v5. Handles clinic admin and doctor workflows: patient management, appointment/session tracking, payment recording, and doctor registration/approval. Includes Firestore security rules hardening and WhatsApp-based PDF sharing.",
    techs: ["Expo", "React Native", "Firebase", "React Query", "Firestore"],
    github: undefined, // TODO: add link
    demo: undefined,   // TODO: add link
    featured: true,
    level: "3-5 · MOBILE",
  },
];

const BONUS: Project[] = [
  {
    id: "collab-notes",
    title: "Collaborative Note-Taking App",
    tagline: "Real-time multi-user notes with cloud sync",
    description:
      "Real-time multi-user note editing and sharing app with cloud storage, version history, and tags/folders for organisation. Built with Firebase for real-time updates and Tailwind CSS.",
    techs: ["React", "Firebase", "Tailwind", "Real-time"],
    github: "https://github.com/abrarpatel0/Note-Taking-App",
    demo: undefined,   // TODO: add link
    level: "BONUS · WEB",
  },
  {
    id: "tooltrust",
    title: "ToolTrust",
    tagline: "Marketplace for shop owners to list and sell tools",
    description:
      "App enabling shop owners to list, browse, and sell tools in a structured marketplace environment.",
    techs: ["React Native", "Expo"],
    github: undefined, // TODO: add link
    demo: undefined,   // TODO: add link
    level: "BONUS · MOBILE",
  },
  {
    id: "flutter-notes",
    title: "Flutter Note-Taking App",
    tagline: "Aesthetic notes app with a lock/chat-lock privacy feature",
    description:
      "Aesthetic note-taking app built with Flutter featuring a lock and chat-lock privacy mechanism to secure personal notes.",
    techs: ["Flutter", "Dart"],
    github: "https://github.com/abrarpatel0/smart-notetaking-app-flutter",
    demo: undefined,   // TODO: add link
    level: "BONUS · FLUTTER",
  },
  {
    id: "hospital-mgmt",
    title: "Hospital Management App",
    tagline: "Mobile + web operations platform for a specific hospital",
    description:
      "Paired mobile and web application built for a specific hospital's day-to-day operational needs.",
    techs: ["React Native", "Expo", "Firebase"],
    github: "https://github.com/abrarpatel0/hospital-1",
    demo: undefined,   // TODO: add link
    level: "BONUS · HEALTH",
  },
];

export default function Projects() {
  const [bonusOpen, setBonusOpen] = useState(false);

  return (
    <section
      id="projects"
      className="relative py-20 px-4"
      style={{ background: "linear-gradient(180deg, #2a3a6a 0%, #1a2a50 100%)" }}
      aria-label="Projects — World 3"
    >
      <div className="absolute top-0 left-0 right-0 h-8 ground-pattern border-b-4 border-black" aria-hidden="true" />

      <div className="max-w-6xl mx-auto pt-10">
        {/* Header */}
        <div className="world-label text-center mb-3">
          ▶ WORLD 3 · PROJECT LEVELS ◀
        </div>
        <p className="font-retro text-center text-xl mb-10" style={{ color: "var(--text-body)" }}>
          Enter a level to explore the code. Some links are{" "}
          <span className="text-coin font-pixel text-[0.45rem]">TODO</span> — stay tuned! 👾
        </p>

        {/* Featured projects grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
          {FEATURED.map((project) => (
            <ProjectCard key={project.id} project={project} variant="featured" />
          ))}
        </div>

        {/* Pipe divider */}
        <div className="flex items-center gap-4 my-8" aria-hidden="true">
          <div className="flex-1 border-t-4 border-dashed border-coin/30" />
          <div className="flex flex-col items-center">
            <div className="w-16 h-4 bg-pipe border-4 border-black border-b-0" />
            <div className="w-12 h-8 bg-pipe border-4 border-black border-t-0" />
          </div>
          <span className="font-pixel text-[0.5rem] text-coin">BONUS LEVELS</span>
          <div className="flex flex-col items-center">
            <div className="w-16 h-4 bg-pipe border-4 border-black border-b-0" />
            <div className="w-12 h-8 bg-pipe border-4 border-black border-t-0" />
          </div>
          <div className="flex-1 border-t-4 border-dashed border-coin/30" />
        </div>

        {/* Bonus toggle */}
        <div className="text-center mb-6">
          <button
            onClick={() => setBonusOpen((o) => !o)}
            className="pixel-btn pixel-btn-red"
            aria-expanded={bonusOpen}
            aria-controls="bonus-projects"
          >
            {bonusOpen ? "▲ HIDE BONUS LEVELS" : "▼ SHOW BONUS LEVELS (+4)"}
          </button>
        </div>

        {/* Bonus projects */}
        {bonusOpen && (
          <div
            id="bonus-projects"
            className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-fadeInUp"
          >
            {BONUS.map((project) => (
              <ProjectCard key={project.id} project={project} variant="bonus" />
            ))}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 ground-pattern border-t-4 border-black" aria-hidden="true" />
    </section>
  );
}
