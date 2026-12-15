"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";
import { CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon, UpIcon } from "../Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section id="contact" className="relative isolate overflow-hidden pt-24 sm:pt-32">
      <div className="aurora" aria-hidden />
      <div className="grain absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-6xl px-5">
        <Heading className="max-w-6xl text-[clamp(2.8rem,8.5vw,7rem)] leading-[0.95]">
          Let&apos;s build something useful.
        </Heading>
        <Reveal className="mt-8 max-w-xl text-lg text-muted" delay={0.1}>
          <p>
            I&apos;m open to software engineering and Odoo development opportunities. Email is the quickest way to
            reach me.
          </p>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-center gap-4" delay={0.15}>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello Haitham")}`}
            className="group break-all font-display text-[clamp(1.35rem,4.6vw,3rem)] font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-se to-odoo bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_3px]">
              {profile.email}
            </span>
          </a>
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold transition-colors hover:border-se"
          >
            {copied ? <CheckIcon className="text-ok" /> : <CopyIcon />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </Reveal>

        <Reveal as="ul" className="mt-10 flex flex-wrap gap-3" delay={0.2}>
          {[
            { href: `mailto:${profile.email}`, label: "Email", icon: <MailIcon />, t: "se" },
            { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon />, t: "odoo" },
            { href: profile.github, label: "GitHub", icon: <GithubIcon />, t: "se" },
          ].map((l) => (
            <li key={l.label} data-track={l.t}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent"
              >
                {l.icon} {l.label}
              </a>
            </li>
          ))}
        </Reveal>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="flex items-center gap-1.5">
          <PinIcon /> {profile.location}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-fg">
          Back to top <UpIcon className="h-4 w-4" />
        </a>
      </footer>
    </section>
  );
}
