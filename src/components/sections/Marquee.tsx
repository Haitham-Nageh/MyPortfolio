import { tracks } from "@/data/profile";

const items = [...tracks.se.stack, ...tracks.odoo.stack.filter((s) => !tracks.se.stack.includes(s))];

export default function Marquee() {
  const row = (hidden: boolean) =>
    items.map((s, i) => (
      <span
        key={`${hidden}-${s}`}
        aria-hidden={hidden || undefined}
        className="flex items-center gap-6 whitespace-nowrap pr-6 font-display text-2xl font-bold tracking-tight text-fg/80 sm:text-3xl"
      >
        {s}
        <span className={`h-2 w-2 rounded-full ${i % 2 ? "bg-odoo" : "bg-se"}`} aria-hidden />
      </span>
    ));
  return (
    <div className="overflow-hidden border-y border-line bg-bg2 py-5" aria-label="Core technologies">
      <div className="marquee">
        <div className="flex">{row(false)}</div>
        <div className="flex">{row(true)}</div>
      </div>
    </div>
  );
}
