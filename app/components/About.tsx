import { FaWhatsapp } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" style={{ padding: "96px 0 88px" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "56px",
          alignItems: "center",
        }}
      >
        <div style={{ flex: "1 1 340px", minWidth: "0", maxWidth: "460px", position: "relative" }}>
          <img
            src="/images/divine-portrait.png"
            alt="Divine Chris-Korie working at his desk"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "4 / 5",
              objectFit: "cover",
              objectPosition: "center top",
              borderRadius: "28px",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "20px",
              bottom: "20px",
              right: "20px",
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "none",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "10px",
                height: "10px",
                borderRadius: "5px",
                background: "#315947",
              }}
            ></span>
            <span style={{ fontSize: "15px", color: "#24364F" }}>
              <strong style={{ color: "#1d2520" }}>Taking on new projects</strong> · UK &amp;
              worldwide
            </span>
          </div>
        </div>
        <div style={{ flex: "999 1 460px", minWidth: "0" }}>
          <p
            style={{
              margin: "0",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "#315947",
              fontWeight: "500",
            }}
          >
            ABOUT ME
          </p>
          <h2
            style={{
              margin: "10px 0 0",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px, 3.6vw, 48px)",
              lineHeight: "1.1",
              letterSpacing: "-0.015em",
            }}
          >
            Hi, I’m Divine. I design, build and manage websites.
          </h2>
          <p style={{ margin: "22px 0 0", fontSize: "18px", color: "#3B4A63" }}>
            For over six years I've built websites and web apps for businesses in FinTech,
            e-commerce and services. My background in product and UI/UX design means I care just as
            much about how your site looks and feels as how fast it loads and how well it converts.
          </p>
          <p style={{ margin: "16px 0 0", fontSize: "18px", color: "#3B4A63" }}>
            My experience managing campaigns, leads, inboxes and day-to-day delivery shaped how I
            founded and structured MyQuickServe Digital Solutions. I lead a team of developers for
            larger projects and stay your point of contact for ongoing website support.
          </p>
          <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a
              href="https://wa.me/447471400056?text=Hi%20Divine%2C%20I%27d%20like%20to%20discuss%20a%20web%20project."
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "52px",
                padding: "0 24px",
                borderRadius: "14px",
                background: "#c1d1bc",
                color: "#052E1F",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              <FaWhatsapp size={20} aria-hidden="true" />
              Chat with me on WhatsApp
            </a>
            <a
              href="#services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "52px",
                padding: "0 22px",
                borderRadius: "14px",
                border: "1px solid #d1ccc1",
                color: "#1d2520",
                fontWeight: "500",
                textDecoration: "none",
              }}
            >
              What I build
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
