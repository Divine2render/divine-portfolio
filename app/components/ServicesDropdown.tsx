"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const links = [
  { href: "#services", label: "All web services" },
  { href: "#ecommerce", label: "E-commerce" },
  { href: "#ai-apps", label: "AI apps and chatbots" },
  { href: "#landing-pages", label: "Landing pages" },
  { href: "#booking", label: "Booking systems" },
  { href: "#membership", label: "Membership portals" },
  { href: "#website-operations", label: "Ongoing website operations" },
  { href: "/operations", label: "Ongoing business operations" },
];

export default function ServicesDropdown() {
  const ref = useRef<HTMLDetailsElement>(null);

  // close when clicking anywhere outside the dropdown
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const el = ref.current;
      if (el && !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const close = (focus = false) => {
    const el = ref.current;
    if (!el) return;
    el.open = false;
    el.querySelector("summary")?.focus({ preventScroll: !focus });
  };

  return (
    <details
      className="services-dropdown"
      ref={ref}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current?.open) {
          e.preventDefault();
          close(true);
        }
      }}
    >
      <summary>Services</summary>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("#") ? (
              <a href={l.href}>{l.label}</a>
            ) : (
              <Link href={l.href}>{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
