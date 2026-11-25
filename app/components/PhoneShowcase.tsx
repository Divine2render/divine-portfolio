import Link from "next/link";

export default function PhoneShowcase() {
  return (
    <section className="home-showcase" aria-labelledby="showcase-title">
      <h2 id="showcase-title">Support for your website and the business behind&nbsp;it</h2>
      <p>Explore what I can build, manage and organise for you.</p>
      <div className="phone-stage">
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
        </a>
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
        </Link>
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
