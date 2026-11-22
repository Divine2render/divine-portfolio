import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/447471400056?text=Hi%20Divine%2C%20I%27d%20like%20to%20discuss%20a%20web%20project."
      aria-label="Chat with Divine on WhatsApp"
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        zIndex: "50",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        minHeight: "56px",
        padding: "8px 18px 8px 10px",
        borderRadius: "999px",
        background: "#c1d1bc",
        color: "#052E1F",
        textDecoration: "none",
        border: "3px solid #FFFFFF",
      }}
    >
      <span style={{ flex: "none", position: "relative", width: "34px", height: "34px" }}>
        <span
          style={{
            position: "absolute",
            inset: "0",
            width: "34px",
            height: "34px",
            borderRadius: "13px",
            background: "#052E1F",
            border: "2px solid #c1d1bc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaWhatsapp size={14} color="#c1d1bc" aria-hidden="true" />
        </span>
      </span>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: "700",
            fontSize: "20px",
          }}
        >
          Chat on WhatsApp
        </span>
        <span style={{ fontSize: "14px", fontWeight: "500" }}>Let's talk about your project</span>
      </span>
    </a>
  );
}
