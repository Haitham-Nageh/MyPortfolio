"use client";

import { useEffect, useState } from "react";

// True once the boot overlay has finished (or was skipped), so hero animations start after it.
export function useBootDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || root.classList.contains("boot-done")) {
      const t = setTimeout(() => setDone(true), 30);
      return () => clearTimeout(t);
    }
    const on = () => setDone(true);
    window.addEventListener("boot-done", on, { once: true });
    return () => window.removeEventListener("boot-done", on);
  }, []);
  return done;
}
