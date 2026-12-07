"use client";

import { ReactNode, useEffect, useRef } from "react";

// Lightweight scroll-reveal: fades + lifts content in as it enters the
// viewport. Content is visible by default (server HTML, no JS, crawlers,
// print). Only after this component mounts are below-the-fold blocks hidden
// and then faded in when scrolled to; anything already on screen at mount is
// left alone. If IntersectionObserver is missing, nothing is ever hidden.
// Respects prefers-reduced-motion via the global media query in globals.css.
export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("reveal-hidden");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    // Safety net: never leave content hidden if the observer doesn't fire
    // (e.g. a full-page capture or a very tall block).
    const onBeforePrint = () => el.classList.remove("reveal-hidden");
    window.addEventListener("beforeprint", onBeforePrint);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", onBeforePrint);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
