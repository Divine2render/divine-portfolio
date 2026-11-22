import Link from "next/link";

export default function VaCta() {
  return (
    <section className="va-cta" aria-labelledby="va-cta-title">
      <h2 id="va-cta-title">Want a hand with your operations?</h2>
      <p>Tell me what’s taking up your time and I’ll suggest where to start.</p>
      <div className="va-actions">
        <a
          className="va-primary"
          href="https://wa.me/447471400056?text=Hi%20Divine%2C%20I%27d%20like%20to%20discuss%20business%20operations%20support."
        >
          Chat on WhatsApp
        </a>
        <a
          className="va-secondary"
          href="mailto:hello@divinechriskorie.co.uk?subject=Business%20operations%20enquiry"
        >
          hello@divinechriskorie.co.uk
        </a>
        <Link href="/#booking-form" className="va-secondary">
          Book me
        </Link>
      </div>
    </section>
  );
}
