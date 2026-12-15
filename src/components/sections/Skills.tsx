import { skillGroups } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";

const dot = {
  se: "bg-se",
  odoo: "bg-odoo",
  both: "bg-gradient-to-br from-se to-odoo",
} as const;

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Heading className="text-4xl sm:text-6xl">What I work with.</Heading>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2"><i className={`h-2.5 w-2.5 rounded-full ${dot.se}`} /> Software</span>
            <span className="flex items-center gap-2"><i className={`h-2.5 w-2.5 rounded-full ${dot.odoo}`} /> Odoo</span>
            <span className="flex items-center gap-2"><i className={`h-2.5 w-2.5 rounded-full ${dot.both}`} /> Both</span>
          </p>
        </div>

        <ul className="border-t border-line">
          {skillGroups.map((g) => (
            <Reveal
              as="li"
              key={g.title}
              data-track={g.track === "odoo" ? "odoo" : "se"}
              className="group grid gap-4 border-b border-line py-7 transition-colors hover:bg-surface/60 md:grid-cols-[17rem_1fr] md:gap-10 md:px-4"
            >
              <div className="flex items-start gap-3">
                <i aria-hidden className={`mt-2 h-3 w-3 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150 ${dot[g.track]}`} />
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">{g.title}</h3>
                  <p className="text-sm text-muted">{g.hint}</p>
                </div>
              </div>
              <ul className="flex flex-wrap items-start gap-2.5">
                {g.items.map((s, k) => (
                  <li
                    key={s}
                    style={{ transitionDelay: `${k * 30}ms` }}
                    className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
