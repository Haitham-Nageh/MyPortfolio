"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { certGroups, certs, education, type Cert, type CertGroup } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";
import { ArrowIcon, CloseIcon } from "../Icons";

export default function Certifications() {
  const [group, setGroup] = useState<CertGroup | "all">("all");
  const [open, setOpen] = useState<Cert | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLUListElement>(null);
  const shown = group === "all" ? certs : certs.filter((c) => c.group === group);

  const show = (c: Cert) => {
    setOpen(c);
    requestAnimationFrame(() => dialog.current?.showModal());
  };
  const scrollBy = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section id="certifications" className="relative bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Heading className="mb-12 text-4xl sm:text-6xl">Education and certificates.</Heading>

        <Reveal
          data-glow
          className="mb-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-surface p-6 sm:p-8"
        >
          <div className="flex items-center gap-5">
            <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-se font-display text-xl font-extrabold text-on-accent">
              BSc
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight">{education.degree}</h3>
              <p className="text-muted">
                {education.school} · {education.place}
              </p>
            </div>
          </div>
          <p className="font-display text-3xl font-bold tracking-tight text-se">{education.period}</p>
        </Reveal>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter certificates" className="flex flex-wrap gap-2">
            {certGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  group === g.id
                    ? "border-se bg-se text-on-accent"
                    : "border-line bg-surface text-muted hover:border-se hover:text-fg"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" aria-label="Scroll certificates left" onClick={() => scrollBy(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-se">
              <ArrowIcon className="rotate-180" />
            </button>
            <button type="button" aria-label="Scroll certificates right" onClick={() => scrollBy(1)} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-se">
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={scroller}
        key={group}
        className="line-in flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
        style={{ scrollbarWidth: "thin" }}
      >
        {shown.map((c) => (
          <li key={c.title} className="w-[78vw] shrink-0 snap-start sm:w-80">
            <button
              type="button"
              onClick={() => show(c)}
              aria-label={`View ${c.title} certificate larger`}
              data-glow
              className="group block h-full w-full overflow-hidden rounded-3xl border border-line bg-surface text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-se"
            >
              <span className="block overflow-hidden border-b border-line bg-surface2">
                <Image
                  src={`/certs/${c.image}.webp`}
                  alt={`${c.title} certificate`}
                  width={720}
                  height={500}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="block p-5">
                <span className="block font-display text-lg font-bold leading-snug tracking-tight">{c.title}</span>
                <span className="mt-1 block text-sm text-muted">
                  {c.issuer} · {c.date}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        aria-label={open?.title ?? "Certificate"}
        className="m-auto max-h-[92vh] w-[min(92vw,56rem)] overflow-auto rounded-3xl border border-line bg-surface p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div>
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{open.title}</h3>
                <p className="text-muted">
                  {open.issuer} · {open.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface2 hover:bg-se hover:text-on-accent"
              >
                <CloseIcon />
              </button>
            </div>
            <Image
              src={`/certs/${open.image}.webp`}
              alt={`${open.title} certificate`}
              width={720}
              height={500}
              className="max-h-[62vh] w-full bg-surface2 object-contain"
            />
            {open.detail && <p className="p-5 text-sm leading-relaxed text-muted sm:p-6">{open.detail}</p>}
          </div>
        )}
      </dialog>
    </section>
  );
}
