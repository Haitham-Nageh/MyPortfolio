import type { Project } from "@/data/profile";

// Small architecture illustrations drawn from what each project does (per the CVs).
// They are diagrams, not screenshots.
const box = "fill-surface2 stroke-current";
const label = "fill-fg font-mono text-[10px]";

function Node({ x, y, w = 72, t }: { x: number; y: number; w?: number; t: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={34} rx={9} className={box} strokeWidth={1.2} />
      <text x={x + w / 2} y={y + 21} textAnchor="middle" className={label}>
        {t}
      </text>
    </g>
  );
}

function Pipeline() {
  return (
    <>
      <path className="flow stroke-current" d="M92 90H128M200 90H236M308 90H334" fill="none" strokeWidth={1.6} />
      <path className="flow stroke-current" d="M272 73C272 38 164 38 164 73" fill="none" strokeWidth={1.6} />
      <text x={218} y={42} textAnchor="middle" className="fill-muted font-mono text-[10px]">retry</text>
      <Node x={20} y={73} t="Event" />
      <Node x={128} y={73} t="Queue" />
      <Node x={236} y={73} t="Worker" />
      <Node x={334} y={73} w={56} t="Sent" />
      <text x={20} y={140} className="fill-muted font-mono text-[10px]">delivery tracking per job</text>
    </>
  );
}

function Chain() {
  const n = ["Property", "Unit", "Lease", "Tenant", "Payments"];
  return (
    <>
      <path className="flow stroke-current" d="M60 90H340" fill="none" strokeWidth={1.6} />
      {n.map((t, i) => (
        <Node key={t} x={10 + i * 76} y={73} w={68} t={t} />
      ))}
      <text x={20} y={140} className="fill-muted font-mono text-[10px]">property → lease → financial workflow</text>
    </>
  );
}

function Routes() {
  return (
    <>
      {[48, 80, 112].map((y) => (
        <g key={y}>
          <rect x={16} y={y - 11} width={96} height={22} rx={6} className={box} strokeWidth={1.1} />
          <path className="flow stroke-current" d={`M112 ${y}H156`} strokeWidth={1.4} fill="none" />
        </g>
      ))}
      <text x={64} y={25} textAnchor="middle" className="fill-muted font-mono text-[10px]">REST routes</text>
      <Node x={156} y={63} w={76} t="RabbitMQ" />
      <path className="flow stroke-current" d="M232 80H272" strokeWidth={1.4} fill="none" />
      <Node x={272} y={63} w={64} t="Workers" />
      <ellipse cx={366} cy={72} rx={18} ry={7} className={box} strokeWidth={1.1} />
      <path d="M348 72v26c0 4 8 7 18 7s18-3 18-7V72" className="fill-surface2 stroke-current" strokeWidth={1.1} />
      <text x={366} y={126} textAnchor="middle" className="fill-muted font-mono text-[9px]">SQL</text>
      <path className="flow stroke-current" d="M336 80H346" strokeWidth={1.4} fill="none" />
    </>
  );
}

function Gesture() {
  const pts: [number, number][] = [[70, 118], [40, 84], [52, 52], [76, 40], [96, 50], [110, 84]];
  return (
    <>
      <g className="stroke-current" strokeWidth={1.4} fill="none">
        {pts.slice(1).map(([x, y], i) => (
          <path key={i} d={`M70 118L${x} ${y}`} />
        ))}
        {[[52, 52, 46, 28], [76, 40, 78, 18], [96, 50, 104, 30]].map(([x, y, a, b], i) => (
          <path key={i} d={`M${x} ${y}L${a} ${b}`} />
        ))}
      </g>
      {[...pts, [46, 28], [78, 18], [104, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.6} className="fill-current" />
      ))}
      <path className="flow stroke-current" d="M140 80H196" strokeWidth={1.6} fill="none" />
      <g className="fill-current">
        {[10, 26, 16, 38, 22, 44, 18, 30, 12, 24, 10].map((h, i) => (
          <rect key={i} x={216 + i * 15} y={80 - h} width={7} height={h * 2} rx={3.5} opacity={0.85} />
        ))}
      </g>
      <text x={216} y={140} className="fill-muted font-mono text-[10px]">gesture → speech, under 1 s</text>
    </>
  );
}

const arts = { pipeline: Pipeline, chain: Chain, routes: Routes, gesture: Gesture };

export default function ProjectArt({ kind }: { kind: Project["art"] }) {
  const Art = arts[kind];
  return (
    <svg
      viewBox="0 0 400 160"
      role="img"
      aria-label={`${kind} architecture illustration`}
      className="h-full w-full text-accent"
      preserveAspectRatio="xMidYMid meet"
    >
      <Art />
    </svg>
  );
}
