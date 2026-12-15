import { projects } from "@/data/profile";
import ProjectArt from "../art/ProjectArt";
import Reveal, { Heading } from "../Reveal";
import { ArrowIcon, GithubIcon } from "../Icons";

// Bento spans on lg (6-col grid): wide / narrow alternate so rows aren't uniform.
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Heading className="mb-14 text-4xl sm:text-6xl">Selected work.</Heading>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => (
            <Reveal
              as="article"
              key={p.name}
              delay={(i % 2) * 0.08}
              data-track={p.track}
              data-glow
              className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/70 ${spans[i]}`}
            >
              <div className={`relative h-44 overflow-hidden border-b border-line bg-bg2 p-4 sm:h-52 ${spans[i] === "lg:col-span-4" ? "lg:h-64" : ""}`}>
                <div className="gridlines absolute inset-0 opacity-40" aria-hidden />
                <div className="relative h-full transition-transform duration-500 group-hover:scale-[1.04]">
                  <ProjectArt kind={p.art} />
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-bg/70 px-2.5 py-1 text-[11px] font-medium text-muted backdrop-blur">
                  Diagram
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-sm font-semibold text-accent">{p.kind}</p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-surface2 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent hover:text-on-accent"
                    >
                      <GithubIcon /> View on GitHub
                      <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="text-sm text-muted">{p.note}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
