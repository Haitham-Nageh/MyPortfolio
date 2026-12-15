"use client";

import { useEffect, useRef, useState } from "react";
import { odoo, profile } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";
import { DownloadIcon } from "../Icons";

function Counter({ n, suffix }: { n: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = String(n);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1100);
          el.textContent = String(Math.round(n * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return (
    <span>
      <span ref={ref}>{n}</span>
      <span className="text-base font-bold sm:text-3xl">{suffix}</span>
    </span>
  );
}

export default function OdooSection() {
  const [i, setI] = useState(0);
  const area = odoo.areas[i];
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") setI((x) => (x + 1) % odoo.areas.length);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI((x) => (x - 1 + odoo.areas.length) % odoo.areas.length);
    else return;
    e.preventDefault();
    requestAnimationFrame(() => document.getElementById(`odoo-tab-${(i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : odoo.areas.length - 1)) % odoo.areas.length}`)?.focus());
  };

  return (
    <section
      id="odoo"
      data-track="odoo"
      className="relative isolate overflow-hidden py-24 sm:py-32"
      style={{ background: "color-mix(in srgb, var(--odoo) 11%, var(--bg))" }}
    >
      <div className="grain absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-6xl px-5">
        <Heading className="max-w-3xl text-4xl sm:text-6xl">ERP development as a discipline.</Heading>
        <Reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-muted" delay={0.1}>
          <p>{odoo.intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal as="dl" className="grid grid-cols-3 gap-4 self-start lg:grid-cols-1 lg:gap-8">
            {odoo.highlights.map((h) => (
              <div key={h.label} className="lg:flex lg:items-baseline lg:gap-5">
                <dd className="whitespace-nowrap font-display text-4xl font-extrabold leading-none tracking-tight text-accent sm:text-6xl lg:min-w-[8.5rem] lg:text-7xl">
                  <Counter n={h.n} suffix={h.suffix} />
                </dd>
                <dt className="mt-2 text-sm leading-snug text-muted lg:mt-0">{h.label}</dt>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="grid gap-4 md:grid-cols-[13rem_1fr]">
            <div
              role="tablist"
              aria-label="Odoo focus areas"
              aria-orientation="vertical"
              onKeyDown={onKey}
              className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-col md:overflow-visible"
            >
              {odoo.areas.map((a, idx) => (
                <button
                  key={a.title}
                  id={`odoo-tab-${idx}`}
                  role="tab"
                  type="button"
                  aria-selected={i === idx}
                  aria-controls="odoo-panel"
                  tabIndex={i === idx ? 0 : -1}
                  onClick={() => setI(idx)}
                  className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                    i === idx
                      ? "border-accent bg-accent text-on-accent shadow-lg"
                      : "border-line bg-surface/70 text-muted hover:border-accent hover:text-fg"
                  }`}
                >
                  {a.title}
                </button>
              ))}
            </div>
            <div
              id="odoo-panel"
              role="tabpanel"
              aria-labelledby={`odoo-tab-${i}`}
              key={i}
              data-glow
              className="line-in min-h-[15rem] rounded-3xl border border-line bg-surface p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{area.title}</h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-muted">{area.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Related topics">
                {area.chips.map((c, k) => (
                  <li
                    key={c}
                    className="line-in rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-accent"
                    style={{ "--i": k + 1 } as React.CSSProperties}
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <a
            href={profile.cvs[1].href}
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition-all hover:shadow-[0_8px_30px_-6px_var(--accent)]"
          >
            <DownloadIcon /> Download the Odoo Developer CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
