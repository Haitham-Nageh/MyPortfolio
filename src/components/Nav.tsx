"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import CvMenu from "./CvMenu";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "odoo", label: "Odoo" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  // Theme lives on <html class="dark">; read it as an external store so SSR stays dark.
  const dark = useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => mo.disconnect();
    },
    () => document.documentElement.classList.contains("dark"),
    () => true,
  );

  // Active section: the one whose band crosses the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    const hero = document.getElementById("top");
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, []);

  // Scroll progress bar + compact state, without re-rendering per frame.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Sliding indicator under the active link.
  useEffect(() => {
    const move = () => {
      const li = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      const p = pill.current;
      if (!p) return;
      if (!li) {
        p.style.opacity = "0";
        return;
      }
      p.style.opacity = "1";
      p.style.width = `${li.offsetWidth}px`;
      p.style.transform = `translateX(${li.offsetLeft}px)`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const themeBtn = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface2 hover:text-fg"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <>
      <div
        ref={progress}
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-se to-odoo"
      />
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border py-1.5 pl-5 pr-1.5 backdrop-blur-xl transition-all duration-300 ${
            scrolled ? "border-line bg-bg/80 shadow-lg shadow-black/10" : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="font-display text-lg font-extrabold tracking-tight">
            Haitham<span className="text-se">.</span>
          </a>

          <ul ref={list} className="relative hidden items-center lg:flex">
            <span
              ref={pill}
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-full bg-surface2 opacity-0 transition-[transform,width,opacity] duration-300 ease-out"
            />
            {links.map((l) => (
              <li key={l.id} data-id={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === l.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            {themeBtn}
            <div className="hidden lg:block">
              <CvMenu compact align="right" />
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full bg-surface2 text-fg lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl transition-[clip-path,opacity] duration-500 lg:hidden ${
          open ? "opacity-100 [clip-path:circle(150%_at_90%_5%)]" : "pointer-events-none opacity-0 [clip-path:circle(0%_at_90%_5%)]"
        }`}
      >
        <ul className="space-y-1">
          {links.map((l, i) => (
            <li
              key={l.id}
              style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
              className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
            >
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block py-2 font-display text-4xl font-bold tracking-tight ${
                  active === l.id ? "text-se" : "text-fg"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8" onClick={(e) => e.stopPropagation()}>
          <CvMenu />
        </div>
      </div>
    </>
  );
}
