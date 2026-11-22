"use client";

import { useRef, type ReactNode } from "react";

export default function MobileMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  const close = (preventScroll: boolean) => {
    const el = ref.current;
    if (!el) return;
    el.open = false;
    el.querySelector("summary")?.focus({ preventScroll });
  };

  return (
    <details
      className="mobile-menu"
      ref={ref}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !e.defaultPrevented && ref.current?.open) close(false);
      }}
    >
      <summary aria-label="Open navigation menu">
        <span className="hamburger" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span>Menu</span>
      </summary>
      {children}
    </details>
  );
}
