"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Vertical line that fills as the reader scrolls through the list.
export default function Timeline({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el || !fill.current) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
    };
    const on = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <ol ref={wrap} className="relative">
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
      <span
        ref={fill}
        aria-hidden
        className="absolute bottom-0 left-0 top-0 w-[2px] origin-top -translate-x-[0.5px] scale-y-0 bg-gradient-to-b from-se via-odoo to-se"
      />
      {children}
    </ol>
  );
}
