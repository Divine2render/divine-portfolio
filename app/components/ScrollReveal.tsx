"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(
        'section:not(#top), .direct-contact, [data-scroll-reveal], .phone-stage',
      ),
    );
    if (!targets.length || !("IntersectionObserver" in window)) return;

    targets.forEach((target) => target.classList.add("scroll-reveal-pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.classList.remove("scroll-reveal-pending");
          target.classList.add("scroll-revealed");
          observer.unobserve(target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return <div className="scroll-reveal-root" ref={rootRef}>{children}</div>;
}
