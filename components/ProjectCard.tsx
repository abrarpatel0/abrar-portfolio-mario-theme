"use client";

import Link from "next/link";
import { triggerCoin } from "./SoundToggle";
import { spawnCoinBurst } from "./gameUtils";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  techs: string[];
  github?: string;
  githubServer?: string;
  demo?: string;
  featured?: boolean;
  level?: string;
}

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "bonus";
}

function handleLinkClick(e: React.MouseEvent) {
  triggerCoin();
  spawnCoinBurst(e.clientX, e.clientY);
}

export default function ProjectCard({ project, variant = "featured" }: ProjectCardProps) {
  const isFeatured = variant === "featured";

  return (
    <article
      className={`project-card border-4 border-black flex flex-col ${
        isFeatured ? "shadow-[6px_6px_0_0_#000]" : "shadow-[4px_4px_0_0_#000]"
      }`}
      style={{ background: isFeatured ? "rgba(0,0,0,0.65)" : "rgba(0,0,0,0.45)" }}
      aria-label={`Project: ${project.title}`}
    >
      {/* ── Header: question-block style ── */}
      <div
        className={`flex items-start gap-3 px-4 py-3 border-b-4 border-black ${
          isFeatured ? "bg-coin" : "bg-brick"
        }`}
      >
        {/* Block icon */}
        <div
          className={`flex-shrink-0 w-10 h-10 border-4 border-black flex items-center justify-center font-pixel text-lg ${
            isFeatured ? "bg-coin-dark" : "bg-brick-dark"
          }`}
          aria-hidden="true"
        >
          {isFeatured ? "?" : "★"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-pixel text-[0.42rem] text-black/60 mb-0.5">
            {project.level ?? (isFeatured ? "FEATURED LEVEL" : "BONUS LEVEL")}
          </div>
          <h3 className="font-pixel text-[0.65rem] text-black leading-tight break-words">
            {project.title}
          </h3>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex-1 p-4 space-y-3">
        {/* Tagline */}
        <p className="font-pixel text-[0.5rem] text-coin leading-relaxed">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="font-retro text-base leading-snug" style={{ color: "var(--text-body)" }}>
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techs.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* ── Footer: links ── */}
      <div className="px-4 pb-4 flex gap-2 flex-wrap items-center">
        {project.github ? (
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn pixel-btn-green text-[0.45rem] !py-1.5 !px-2.5"
            onClick={handleLinkClick}
            aria-label={`View ${project.title} on GitHub`}
          >
            🐙 GITHUB
          </Link>
        ) : (
          <span
            className="pixel-btn pixel-btn-green text-[0.45rem] !py-1.5 !px-2.5 opacity-40 cursor-not-allowed"
            title="TODO: add GitHub link"
            aria-label="GitHub link coming soon"
          >
            🐙 GITHUB
          </span>
        )}

        {/* Secondary server repo link for dual-repo projects */}
        {project.githubServer && (
          <Link
            href={project.githubServer}
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-[0.38rem] text-coin/80 hover:text-coin transition-colors underline underline-offset-2"
            onClick={handleLinkClick}
            aria-label={`View ${project.title} server repo on GitHub`}
          >
            📦 SERVER →
          </Link>
        )}

        {project.demo ? (
          <Link
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn pixel-btn-gold text-[0.45rem] !py-1.5 !px-2.5"
            onClick={handleLinkClick}
            aria-label={`View live demo of ${project.title}`}
          >
            🚀 LIVE
          </Link>
        ) : (
          <span
            className="pixel-btn pixel-btn-gold text-[0.45rem] !py-1.5 !px-2.5 opacity-40 cursor-not-allowed"
            title="TODO: add live demo link"
            aria-label="Live demo coming soon"
          >
            🚀 DEMO
          </span>
        )}
      </div>
    </article>
  );
}
