"use client";

import { useEffect, useRef } from "react";

const lines = [
  "loading profile",
  "mounting backend + odoo tracks",
  "connecting to acora",
  "ready",
];

// Short system-boot intro, shown once per session. The page content is already in the DOM
// underneath, so it never blocks crawlers or keyboard users for long.
export default function Boot() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const log = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      try { sessionStorage.setItem("booted", "1"); } catch {}
      html.classList.add("boot-done");
      window.dispatchEvent(new Event("boot-done"));
    };
    if (html.classList.contains("boot-done") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const total = 1500;
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      const eased = 1 - Math.pow(1 - t, 2.2);
      if (bar.current) bar.current.style.transform = `scaleX(${eased})`;
      if (pct.current) pct.current.textContent = String(Math.round(eased * 100)).padStart(3, " ");
      const want = Math.min(lines.length, Math.floor(eased * (lines.length + 0.4)) + 1);
      while (shown < want && log.current) {
        const li = log.current.children[shown] as HTMLElement | undefined;
        if (li) li.style.opacity = "1";
        shown++;
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        root.current?.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
          { duration: 650, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" },
        );
        setTimeout(finish, 600);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="boot fixed inset-0 z-[100] grid place-items-center bg-bg"
    >
      <div className="w-[min(88vw,26rem)]">
        <p className="font-display text-3xl font-extrabold tracking-tight">
          Haitham<span className="text-se">.</span>
        </p>
        <ul ref={log} className="mt-6 space-y-1.5 font-mono text-sm text-muted">
          {lines.map((l, i) => (
            <li key={l} className="opacity-0 transition-opacity duration-200">
              <span className={i === lines.length - 1 ? "text-ok" : "text-se"}>&gt;</span> {l}
            </li>
          ))}
        </ul>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-surface2">
          <div ref={bar} className="h-full origin-left scale-x-0 rounded-full bg-se" />
        </div>
        <p className="mt-2 text-right font-mono text-xs text-muted">
          <span ref={pct}>  0</span>%
        </p>
      </div>
    </div>
  );
}
