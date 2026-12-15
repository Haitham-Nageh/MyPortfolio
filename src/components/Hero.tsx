"use client";

import { useState } from "react";
import { profile, tracks, type Track } from "@/data/profile";
import CvMenu from "./CvMenu";
import { ArrowIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon } from "./Icons";
import { useBootDone } from "./useBootDone";

const order: Track[] = ["se", "odoo"];

export default function Hero() {
  const [track, setTrack] = useState<Track>("se");
  const ready = useBootDone();
  const t = tracks[track];
  const first = profile.name.split(" ")[0];
  const last = profile.name.split(" ")[1];

  const lines = [
    { k: "whoami", v: `haitham.alawneh / ${t.label.toLowerCase()}` },
    { k: "focus", v: t.line },
    { k: "stack", v: t.stack.join("  ") },
    { k: t.proofKey, v: t.proof },
  ];

  return (
    <section
      id="top"
      data-track={track}
      className={`relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 ${ready ? "in" : ""}`}
    >
      <div className="aurora" aria-hidden />
      <div className="gridlines absolute inset-0 -z-10" aria-hidden />
      <div className="grain absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            className="mb-6 inline-flex flex-wrap items-center gap-x-3 gap-y-2 text-sm"
            style={{ opacity: ready ? 1 : 0, transition: "opacity .6s .1s" }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2.5 pr-4 font-medium backdrop-blur">
              <span className="pulse h-2.5 w-2.5 rounded-full bg-se" aria-hidden />
              Software Engineer Intern at Acora UAE
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <PinIcon /> {profile.location}
            </span>
          </p>

          <h1 className="font-display text-[clamp(3.4rem,13vw,8.75rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
            <span className={`mask ${ready ? "in" : ""}`}>
              <span style={{ "--d": "0s" } as React.CSSProperties}>{first}</span>
            </span>
            <span className={`mask ${ready ? "in" : ""}`}>
              <span style={{ "--d": "0.12s" } as React.CSSProperties}>{last}</span>
            </span>
          </h1>

          <div
            className="mt-8 max-w-xl"
            style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(10px)", transition: "all .8s .35s" }}
          >
            <div
              role="group"
              aria-label="Choose a direction"
              className="relative mb-5 inline-grid grid-cols-2 rounded-full border border-line bg-surface/70 p-1 backdrop-blur"
            >
              <span
                aria-hidden
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
                style={{ transform: track === "odoo" ? "translateX(100%)" : "none" }}
              />
              {order.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={track === id}
                  onClick={() => setTrack(id)}
                  className={`relative z-10 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-6 ${
                    track === id ? "text-on-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {tracks[id].label}
                </button>
              ))}
            </div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">{profile.tagline}</p>
          </div>

          <div
            className="mt-9 flex flex-wrap items-center gap-3"
            style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(10px)", transition: "all .8s .5s" }}
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition-all duration-500 hover:shadow-[0_8px_30px_-6px_var(--accent)]"
            >
              View my work
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <CvMenu />
            <a
              href="#contact"
              className="rounded-full px-4 py-3.5 text-sm font-semibold underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-accent"
            >
              Contact me
            </a>
          </div>

          <ul
            className="mt-8 flex items-center gap-2"
            style={{ opacity: ready ? 1 : 0, transition: "opacity .8s .7s" }}
          >
            {[
              { href: profile.github, label: "GitHub", icon: <GithubIcon /> },
              { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
              { href: `mailto:${profile.email}`, label: "Email", icon: <MailIcon /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-label={`${t.label} profile`}
          data-glow
          className="relative rounded-3xl border border-line bg-surface/80 shadow-2xl shadow-black/20 backdrop-blur-md"
          style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(24px) scale(.98)", transition: "all .9s .45s cubic-bezier(.2,.7,.2,1)" }}
        >
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
            <span className="ml-3 font-mono text-xs text-muted">~/haitham/{track === "se" ? "software" : "odoo"}</span>
          </div>
          <div key={track} className="space-y-4 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
            {lines.map((l, i) => (
              <div key={l.k} className="line-in" style={{ "--i": i } as React.CSSProperties}>
                <p className="text-accent">
                  <span className="select-none text-muted">$ </span>
                  {l.k}
                </p>
                <p className={`mt-1 break-words pl-3 text-fg ${i === lines.length - 1 ? "caret" : ""}`}>{l.v}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
