import { FaLinkedinIn, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function DirectContact() {
  return (
    <div className="direct-contact">
      <span className="studio-label">DIRECT CONTACT</span>
      <a className="dc-pill" href="https://wa.me/447471400056">
        <FaWhatsapp size={16} aria-hidden="true" />
        WhatsApp
      </a>
      <a className="dc-pill" href="tel:+447471400056" aria-label="Call Divine">
        <FaPhoneAlt size={16} aria-hidden="true" />
        Call me
      </a>
      <a className="dc-pill" href="https://www.linkedin.com/in/divine-chris-korie-68a392377/">
        <FaLinkedinIn size={16} aria-hidden="true" />
        LinkedIn
      </a>
    </div>
  );
}
