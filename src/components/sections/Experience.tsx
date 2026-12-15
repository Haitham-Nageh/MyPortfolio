import { experience } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";
import Timeline from "../Timeline";

const trackLabel = { se: "Software engineering", odoo: "Odoo ERP", other: "Leadership" } as const;

export default function Experience() {
  return (
    <section id="experience" className="relative bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Heading className="text-4xl sm:text-6xl">Where I&apos;ve been building.</Heading>
          <p className="flex items-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-se" /> Software</span>
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-odoo" /> Odoo</span>
          </p>
        </div>

        <Timeline>
          {experience.map((e, i) => (
            <Reveal
              as="li"
              key={e.role + e.org}
              delay={0.05}
              data-track={e.track === "other" ? undefined : e.track}
              className="group/item relative pb-8 pl-9 last:pb-0 sm:pl-14"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-7 h-[15px] w-[15px] -translate-x-[7px] rounded-full border-[3px] border-bg2 transition-colors duration-500 sm:top-9 ${
                  e.current ? "pulse bg-se" : "bg-line group-[.in]/item:bg-accent"
                } ${e.track === "other" ? "group-[.in]/item:bg-muted" : ""}`}
              />
              <article
                data-glow
                className={`rounded-3xl border bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                  e.current ? "border-se/70 shadow-[0_0_0_1px_var(--se),0_20px_60px_-20px_var(--se)]" : "border-line"
                } ${i === 0 ? "sm:p-10" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                    {trackLabel[e.track]}
                  </span>
                  {e.current && (
                    <span className="flex items-center gap-1.5 rounded-full bg-ok/15 px-3 py-1 text-xs font-semibold text-ok">
                      <i className="h-1.5 w-1.5 rounded-full bg-ok" /> Current
                    </span>
                  )}
                  <span className="text-sm text-muted">{e.period}</span>
                </div>
                <h3 className={`mt-4 font-display font-bold tracking-tight ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                  {e.role}
                </h3>
                <p className="mt-1 text-lg text-accent">{e.org}</p>
                <ul className="mt-5 max-w-[68ch] space-y-2.5 leading-relaxed text-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-[0.65em] h-px w-4 shrink-0 bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                {e.tech && (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {e.tech.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
