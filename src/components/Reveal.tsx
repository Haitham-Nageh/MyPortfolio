"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer?.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
  }
  return observer;
}

// Adds the "in" class once the element scrolls into view. CSS (.rv / .mask) does the animating.
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = getObserver();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return (
    <Tag
      ref={ref}
      className={`rv ${className}`}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Section heading with a masked line reveal.
export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = getObserver();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return (
    <h2 ref={ref} className={`font-display font-bold leading-[1.02] tracking-tight ${className}`}>
      <span className="mask">
        <span>{children}</span>
      </span>
    </h2>
  );
}
