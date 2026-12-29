"use client";

import { useState, useRef } from "react";
import { spawnCoinBurst, showOneUpToast } from "./gameUtils";

type FormState = "idle" | "loading" | "success" | "mailto" | "error";

const EMAIL = "abrarpatelxr@gmail.com";
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
const FORMSPREE_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : null;

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg(`Could not copy automatically. Please email ${EMAIL} directly.`);
      setState("error");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name) {
      setErrorMsg("Please enter your name.");
      setState("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      setState("error");
      return;
    }

    if (message.length < 5) {
      setErrorMsg("Please write a short message (at least 5 characters).");
      setState("error");
      return;
    }

    // No Formspree endpoint configured — open pre-filled email draft honestly
    if (!FORMSPREE_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Abrar,\n\n${message}\n\n— ${name}\nReply-to: ${email}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setState("mailto");
      return;
    }

    setState("loading");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setState("success");
        formRef.current?.reset();

        // 1UP toast + coin burst at centre of viewport
        showOneUpToast();
        spawnCoinBurst(window.innerWidth / 2, window.innerHeight / 2);
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(
          (json as { error?: string }).error ??
            `Unable to send message right now. Please email ${EMAIL} directly.`
        );
        setState("error");
      }
    } catch {
      setErrorMsg(`Network error. Please email me directly at ${EMAIL}`);
      setState("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 px-4"
      style={{ background: "linear-gradient(180deg, #0a0e27 0%, #060918 100%)" }}
      aria-label="Contact — World 4 Castle"
    >
      <div className="absolute top-0 left-0 right-0 h-8 ground-pattern border-b-4 border-black" aria-hidden="true" />

      <div className="max-w-3xl mx-auto pt-10">
        {/* World label */}
        <div className="world-label text-center mb-4">
          ▶ WORLD 4-1 · CASTLE ◀
        </div>

        {/* Castle ASCII pixel art */}
        <div
          className="text-center font-pixel text-[0.4rem] leading-tight mb-6 text-coin/80"
          aria-hidden="true"
        >
          {"   ██   ██   ██   ".split("").join("")}
          <br />
          {"   ██████████████   "}
          <br />
          {"   ██  CASTLE  ██   "}
          <br />
          {"   ██████████████   "}
          <br />
          {"  ████████████████  "}
        </div>

        <h2
          className="font-pixel text-center text-[0.75rem] sm:text-[1rem] text-coin mb-3 leading-relaxed"
          style={{ textShadow: "3px 3px 0 #000" }}
        >
          🏰 YOU REACHED THE CASTLE!
        </h2>
        <p className="font-retro text-center text-xl mb-10" style={{ color: "var(--text-body)" }}>
          The princess may not be here, but I am! Let&apos;s build something awesome together. 🎮
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* ── Contact Form ── */}
          <div>
            <div
              className="border-4 border-black p-6"
              style={{ background: "rgba(255,255,255,0.04)", boxShadow: "6px 6px 0 0 #000" }}
            >
              <h3 className="font-pixel text-[0.6rem] text-coin mb-6">SEND A MESSAGE</h3>

              {state === "success" ? (
                <div className="text-center py-8" role="status">
                  <div className="text-4xl mb-4">🍄</div>
                  <p className="font-pixel text-[0.6rem] text-pipe-light leading-relaxed">
                    1UP! MESSAGE SENT!
                  </p>
                  <p className="font-retro text-lg mt-2" style={{ color: "var(--text-body)" }}>
                    Message received! I&apos;ll reply soon. 🎉
                  </p>
                </div>
              ) : state === "mailto" ? (
                <div className="text-center py-6 space-y-3" role="status">
                  <div className="text-4xl">📧</div>
                  <p className="font-pixel text-[0.55rem] text-coin leading-relaxed">
                    EMAIL DRAFT OPENED
                  </p>
                  <p className="font-retro text-lg" style={{ color: "var(--text-body)" }}>
                    Your email client should open with your message pre-filled. Hit send there, or email me directly at{" "}
                    <a href={`mailto:${EMAIL}`} className="text-coin underline">
                      {EMAIL}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setState("idle")}
                    className="pixel-btn pixel-btn-green text-[0.45rem]"
                  >
                    ↩ BACK TO FORM
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-pixel text-[0.45rem] text-white/70 mb-2"
                    >
                      PLAYER NAME *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-3 py-2 border-4 border-black font-retro text-lg outline-none focus:border-coin transition-colors"
                      style={{ background: "rgba(0,0,0,0.5)", color: "var(--text-body)" }}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-pixel text-[0.45rem] text-white/70 mb-2"
                    >
                      EMAIL (SAVE POINT) *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 border-4 border-black font-retro text-lg outline-none focus:border-coin transition-colors"
                      style={{ background: "rgba(0,0,0,0.5)", color: "var(--text-body)" }}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-pixel text-[0.45rem] text-white/70 mb-2"
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="What's on your mind?"
                      className="w-full px-3 py-2 border-4 border-black font-retro text-lg outline-none focus:border-coin transition-colors resize-none"
                      style={{ background: "rgba(0,0,0,0.5)", color: "var(--text-body)" }}
                      aria-required="true"
                    />
                  </div>

                  {state === "error" && (
                    <p
                      className="font-retro text-base text-red-400 border-2 border-red-400 px-3 py-2"
                      role="alert"
                    >
                      ⚠ {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === "loading"}
                    className={`pixel-btn pixel-btn-red w-full text-center ${
                      state === "loading" ? "opacity-60 cursor-wait" : ""
                    }`}
                    aria-busy={state === "loading"}
                  >
                    {state === "loading"
                      ? "SENDING…"
                      : FORMSPREE_ENDPOINT
                        ? "🚀 SEND MESSAGE"
                        : "📧 OPEN EMAIL DRAFT"}
                  </button>
                  {!FORMSPREE_ENDPOINT && (
                    <p className="font-retro text-base text-white/60 text-center">
                      Opens your default email client pre-filled with your message.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* ── Direct Links ── */}
          <div className="flex flex-col gap-4">
            <h3 className="font-pixel text-[0.6rem] text-coin">OR FIND ME HERE</h3>

            {[
              {
                icon: "📧",
                label: "Email",
                value: "abrarpatelxr@gmail.com",
                href: "mailto:abrarpatelxr@gmail.com",
              },
              {
                icon: "🐙",
                label: "GitHub",
                value: "github.com/abrarpatel0",
                href: "https://github.com/abrarpatel0",
              },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "linkedin.com/in/abrar-patel",
                href: "https://linkedin.com/in/abrar-patel",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 p-4 border-4 border-black card-hover no-underline"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  boxShadow: "4px 4px 0 0 #000",
                }}
                aria-label={`${link.label}: ${link.value}`}
              >
                <span className="text-2xl">{link.icon}</span>
                <div>
                  <div className="font-pixel text-[0.45rem] text-white/50 mb-1">
                    {link.label}
                  </div>
                  <div className="font-retro text-lg text-coin break-all">
                    {link.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Copy email helper */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="pixel-btn pixel-btn-gold text-[0.45rem] w-full text-center"
              aria-label="Copy email address"
            >
              {copied ? "✓ EMAIL COPIED!" : "📋 COPY EMAIL ADDRESS"}
            </button>

            {/* Availability badge */}
            <div
              className="flex items-center gap-3 px-4 py-3 border-4 border-pipe mt-2"
              style={{ background: "rgba(0,168,0,0.15)" }}
            >
              <div className="w-3 h-3 bg-pipe rounded-full animate-pulse" aria-hidden="true" />
              <span className="font-pixel text-[0.5rem] text-pipe-light">
                OPEN TO OPPORTUNITIES
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-8 ground-pattern border-t-4 border-black" aria-hidden="true" />
    </section>
  );
}
