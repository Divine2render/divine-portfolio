import { FaEnvelope, FaGlobe, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import BookingForm from "./BookingForm";

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "56px 0 96px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div
          className="contact-panel"
          style={{
            background: "#1b211e",
            color: "#FFFFFF",
            borderRadius: "28px",
            padding: "clamp(28px, 5vw, 64px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: "0" }}>
            <div
              style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "22px" }}
            >
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                  }}
                >
                  Divine Chris-Korie
                </span>
                <span style={{ fontSize: "14px", color: "#94A3BC" }}>
                  You'll be talking to me directly
                </span>
              </span>
            </div>
            <p
              style={{
                margin: "0",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#a9c2ab",
              }}
            >
              LET'S TALK
            </p>
            <h2
              style={{
                margin: "10px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(32px, 3.6vw, 48px)",
                lineHeight: "1.1",
              }}
            >
              Have a project in mind?
            </h2>
            <p style={{ margin: "16px 0 0", fontSize: "18px", color: "#C9D4E5" }}>
              Chat on WhatsApp, email or call directly. I usually reply within one working day.
            </p>
            <div
              style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <a
                href="https://wa.me/447471400056?text=Hi%20Divine%2C%20I%27d%20like%20to%20discuss%20a%20web%20project."
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "18px",
                  minHeight: "84px",
                  padding: "16px 24px",
                  borderRadius: "16px",
                  background: "#c1d1bc",
                  color: "#052E1F",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "52px",
                    height: "52px",
                    borderRadius: "26px",
                    background: "#052E1F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FaWhatsapp size={28} color="#c1d1bc" aria-hidden="true" />
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: "700",
                      fontSize: "22px",
                    }}
                  >
                    Chat on WhatsApp
                  </span>
                  <span style={{ fontSize: "15px", fontWeight: "500" }}>
                    +44 7471 400056 · the fastest way to reach me
                  </span>
                </span>
              </a>
              <a
                href="tel:+447471400056"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  minHeight: "64px",
                  padding: "12px 20px",
                  borderRadius: "14px",
                  background: "#252e28",
                  border: "1px solid #46534a",
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                <FaPhoneAlt size={22} color="#a9c2ab" aria-hidden="true" />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "13px", color: "#94A3BC" }}>Call</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>+44 7471 400056</span>
                </span>
              </a>
              <a
                href="mailto:hello@divinechriskorie.co.uk"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  minHeight: "64px",
                  padding: "12px 20px",
                  borderRadius: "14px",
                  background: "#252e28",
                  border: "1px solid #46534a",
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                <FaEnvelope size={22} color="#a9c2ab" aria-hidden="true" />
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    lineHeight: "1.3",
                    minWidth: "0",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#94A3BC" }}>Email</span>
                  <span style={{ fontWeight: "600", fontSize: "17px", overflowWrap: "anywhere" }}>
                    hello@divinechriskorie.co.uk
                  </span>
                </span>
              </a>
              <a
                href="https://divinechriskorie.co.uk"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  minHeight: "64px",
                  padding: "12px 20px",
                  borderRadius: "14px",
                  background: "#252e28",
                  border: "1px solid #46534a",
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                <FaGlobe size={22} color="#a9c2ab" aria-hidden="true" />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "13px", color: "#94A3BC" }}>Portfolio</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>
                    divinechriskorie.co.uk
                  </span>
                </span>
              </a>
            </div>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
