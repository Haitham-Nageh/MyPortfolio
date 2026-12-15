"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { ChevronIcon, DownloadIcon } from "./Icons";

export default function CvMenu({
  compact = false,
  align = "left",
}: {
  compact?: boolean;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={
          compact
            ? "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent"
            : "inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:border-accent"
        }
      >
        <DownloadIcon /> {compact ? "Resume" : "Download CV"}
        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          className={`absolute top-full z-50 mt-2 w-72 max-w-[85vw] rounded-2xl border border-line bg-surface p-2 shadow-2xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {profile.cvs.map((cv, i) => (
            <li key={cv.href}>
              <a
                href={cv.href}
                download
                data-track={i === 0 ? "se" : "odoo"}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface2"
              >
                <span className="h-8 w-1.5 rounded-full bg-accent" aria-hidden />
                <span>
                  <span className="block text-sm font-semibold">{cv.label}</span>
                  <span className="block text-xs text-muted">{cv.note} · PDF</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
