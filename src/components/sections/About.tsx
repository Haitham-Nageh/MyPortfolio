import { about } from "@/data/profile";
import Reveal, { Heading } from "../Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Heading className="text-4xl sm:text-6xl">
            Engineer first,
            <br />
            ERP in depth.
          </Heading>
          <Reveal className="space-y-5" delay={0.1}>
            <p className="font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {about.intro}
            </p>
            <p className="max-w-[62ch] text-lg leading-relaxed text-muted">{about.detail}</p>
          </Reveal>
        </div>

        <Reveal as="ol" className="relative mt-20 grid gap-8 md:grid-cols-5 md:gap-4" aria-label="Career path">
          <span aria-hidden className="absolute left-[5px] top-2 bottom-2 w-px bg-line md:inset-x-0 md:left-0 md:top-[6px] md:h-px md:w-auto md:bottom-auto" />
          {about.path.map((p, i) => (
            <li
              key={p.when}
              className="relative pl-8 md:pl-0 md:pr-3 md:pt-8"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-3 w-3 rounded-full md:top-0 ${
                  p.current ? "pulse bg-se" : i % 2 ? "bg-odoo" : "bg-muted"
                }`}
              />
              <p className={`font-display text-2xl font-bold tracking-tight ${p.current ? "text-se" : ""}`}>{p.when}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.what}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
