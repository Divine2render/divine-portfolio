"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, hover, inView, stagger } from "motion";

export default function PhoneShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);

  // Phone bounce-in + hover lift (Motion, the Framer Motion engine)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phones = Array.from(stage.querySelectorAll<HTMLElement>(".service-phone"));
    const parts = (el: HTMLElement) =>
      Array.from(el.querySelectorAll<HTMLElement>(".demo-card, .demo-pill"));

    // resting transform of each phone, read from the CSS
    const base = phones.map((el) => {
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      return { rotate: Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI), y: m.f };
    });

    phones.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = `translateY(${base[i].y + 180}px) rotate(${base[i].rotate * 2.2}deg) scale(.7)`;
      parts(el).forEach((p) => {
        p.style.opacity = "0";
        p.style.transform = "scale(.6)";
      });
    });

    const stopInView = inView(
      stage,
      () => {
        phones.forEach((el, i) => {
          const b = base[i];
          const delay = [0.15, 0, 0.3][i] ?? i * 0.15;
          animate(el, { opacity: 1 }, { duration: 0.3, delay });
          animate(
            el,
            { y: [b.y + 180, b.y], rotate: [b.rotate * 2.2, b.rotate], scale: [0.7, 1] },
            { type: "spring", stiffness: 260, damping: 13, mass: 1, delay },
          ).then(() => {
            el.style.transform = "";
            el.dataset.landed = "1";
          });
          animate(
            parts(el),
            { opacity: 1, scale: [0.6, 1] },
            {
              type: "spring",
              stiffness: 380,
              damping: 15,
              delay: stagger(0.08, { startDelay: delay + 0.35 }),
            },
          );
        });
      },
      { amount: 0.25 },
    );

    // drop the landed transform on a width change so CSS takes over again
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      phones.forEach((el) => {
        if (el.dataset.landed) el.style.transform = "";
      });
    };
    window.addEventListener("resize", onResize);

    // hover / focus lift (desktop pointers only)
    const cleanups: Array<() => void> = [];
    if (window.matchMedia("(hover: hover) and (min-width: 641px)").matches) {
      phones.forEach((el, i) => {
        const b = base[i];
        const lift = () => {
          if (el.dataset.landed)
            animate(
              el,
              { y: b.y - 14, rotate: b.rotate * 0.5, scale: 1.03 },
              { type: "spring", stiffness: 400, damping: 14 },
            );
        };
        const rest = () => {
          if (el.dataset.landed)
            animate(
              el,
              { y: b.y, rotate: b.rotate, scale: 1 },
              { type: "spring", stiffness: 400, damping: 18 },
            );
        };
        cleanups.push(
          hover(el, () => {
            lift();
            return rest;
          }),
        );
        el.addEventListener("focus", lift);
        el.addEventListener("blur", rest);
        cleanups.push(() => {
          el.removeEventListener("focus", lift);
          el.removeEventListener("blur", rest);
        });
      });
    }

    return () => {
      stopInView();
      window.removeEventListener("resize", onResize);
      cleanups.forEach((fn) => fn());
      phones.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        delete el.dataset.landed;
        parts(el).forEach((p) => {
          p.style.opacity = "";
          p.style.transform = "";
        });
      });
    };
  }, []);

  return (
    <section className="home-showcase" aria-labelledby="showcase-title">
      <h2 id="showcase-title">Support for your website and the business behind&nbsp;it</h2>
      <p>Explore what I can build, manage and organise for you.</p>
      <div className="phone-stage" ref={stageRef}>
        <a className="service-phone" href="#services">
          <span className="phone-content">
            <small>01 · WEB DEVELOPMENT</small> <strong>Build your website</strong>{" "}
            <span className="phone-demo">
              <span className="demo-card">
                <img
                  className="demo-product"
                  src="/images/demo-tshirt.webp"
                  alt="Printed T-shirt from Olympica Stores"
                />
                <b>Everyday essentials</b> <span>£29.00</span>{" "}
                <span className="demo-button">Add to Bag</span>
              </span>
            </span>{" "}
            <span className="demo-caption">Real product · Olympica Stores</span>{" "}
            <span className="phone-link">Explore web services →</span>
          </span>
        </a>{" "}
        <Link href="/operations" className="service-phone">
          <span className="phone-content">
            <small>02 · BUSINESS OPERATIONS</small> <strong>Organise your operations</strong>{" "}
            <span className="phone-demo">
              <span className="demo-card">
                <span>Lead overview</span> <b className="demo-number">+42</b> <span>New leads</span>{" "}
                <svg className="demo-chart" viewBox="0 0 160 55" aria-hidden="true">
                  <path
                    d="M2 49L25 40L46 44L70 26L95 31L120 13L156 4"
                    fill="none"
                    stroke="#23835f"
                    strokeWidth="4"
                  />
                </svg>
              </span>{" "}
              <span className="demo-card">
                <b>✓ Meeting confirmed</b> <span>Tuesday · 10:00</span>
              </span>{" "}
              <span className="demo-pill">✓ Inbox organised</span>
            </span>{" "}
            <span className="demo-caption">Illustrative preview</span>{" "}
            <span className="phone-link">Explore operations support →</span>
          </span>
        </Link>{" "}
        <a className="service-phone" href="#website-operations">
          <span className="phone-content">
            <small>03 · WEBSITE CARE</small> <strong>Keep your site running</strong>{" "}
            <span className="phone-demo">
              <span className="demo-card">
                <span className="speed-gauge">
                  <b>98</b> <span>/100</span>
                </span>{" "}
                <b>Speed score</b>
              </span>{" "}
              <span className="demo-card">
                <span>✓ 99.9% uptime</span> <span>✓ SSL active</span>{" "}
                <span>✓ Daily backup complete</span>
              </span>
            </span>{" "}
            <span className="demo-caption">Illustrative preview</span>{" "}
            <span className="phone-link">Explore website care →</span>
          </span>
        </a>
      </div>
    </section>
  );
}
