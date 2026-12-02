"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealVariant = "fade-up" | "fade-in" | "image";

const observed = new WeakSet<Element>();
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === "undefined" || !("IntersectionObserver" in window)) return observer;
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer?.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8%" });
  return observer;
}

export function Reveal({ children, variant = "fade-up", delay = 0, className = "" }: { children: ReactNode; variant?: RevealVariant; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("motion-enabled");
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--motion-delay", `${delay}ms`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return;
    }
    const sharedObserver = getObserver();
    if (!sharedObserver || observed.has(element)) {
      element.classList.add("is-visible");
      return;
    }
    observed.add(element);
    sharedObserver.observe(element);
    return () => sharedObserver?.unobserve(element);
  }, [delay]);

  return <div ref={ref} data-motion-reveal data-motion-variant={variant} className={`motion-reveal ${className}`}>{children}</div>;
}

export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <Reveal variant="image" className={className}>{children}</Reveal>;
}
