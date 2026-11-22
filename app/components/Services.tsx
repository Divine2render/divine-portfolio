export default function Services() {
  return (
    <section id="services" style={{ padding: "96px 0 40px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <p
          style={{
            margin: "0",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "14px",
            color: "#315947",
            fontWeight: "500",
          }}
        >
          WHAT YOU CAN HIRE ME FOR
        </p>
        <h2
          style={{
            margin: "10px 0 0",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(32px, 3.6vw, 48px)",
            lineHeight: "1.1",
            letterSpacing: "-0.015em",
            maxWidth: "760px",
          }}
        >
          Specialised packages
        </h2>
        <p style={{ margin: "18px 0 0", fontSize: "18px", color: "#3B4A63", maxWidth: "680px" }}>
          Choose the build that fits what your business needs to do.
        </p>
        {/* Featured: E-commerce */}
        <article className="commerce-flagship" aria-labelledby="ecommerce">
          <span className="flagship-badge">01 · Flagship service</span>
          <h3 id="ecommerce">E-commerce that connects to the tools you already use</h3>
          <p>
            I build easy-to-shop online stores and connect them to the systems your team already
            uses.
          </p>
          <ul>
            <li>
              <strong>Custom storefronts</strong> with fast pages and a structure that helps search
              engines find your products.
            </li>
            <li>
              <strong>Stock and order integration</strong> to keep inventory and order details in
              sync.
            </li>
            <li>
              <strong>CRM and fulfilment connections</strong> to reduce manual updates from checkout
              to delivery.
            </li>
          </ul>
          <a className="commerce-cta" href="#contact">
            Discuss your store <span aria-hidden="true">→</span>
          </a>
          <div className="commerce-stack">
            <span>Built with</span>
            <span>Next.js</span>
            <span>React</span>
            <span>Astro</span>
          </div>
        </article>
        {/* Other services */}
        <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <article
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              background: "#FFFFFF",
              border: "1px solid #DCE3EE",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#315947",
              }}
            >
              02
            </span>
            <h3
              id="ai-apps"
              style={{
                margin: "0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "26px",
                lineHeight: "1.2",
              }}
            >
              AI-powered web apps &amp; intelligent chatbots
            </h3>
            <p style={{ margin: "0", color: "#3B4A63" }}>
              Automate routine work and help customers get answers faster.
            </p>
            <ul
              style={{
                margin: "4px 0 0",
                padding: "0 0 0 20px",
                color: "#3B4A63",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li>
                <strong style={{ color: "#1d2520" }}>Workflow automation</strong> · customer portals
                and dashboards that take manual work off your team.
              </li>
              <li>
                <strong style={{ color: "#1d2520" }}>Custom AI assistants</strong> · chatbots and
                recommendation engines built on OpenAI and Anthropic Claude APIs to handle support,
                qualify leads and curate products on the fly.
              </li>
            </ul>
            <p
              style={{
                margin: "auto 0 0",
                paddingTop: "18px",
                borderTop: "1px solid #DCE3EE",
                fontSize: "15px",
                color: "#5A6880",
              }}
            >
              Value:{" "}
              <strong
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                  color: "#315947",
                }}
              >
                Hours of support and admin saved, every week
              </strong>
            </p>
          </article>
          <article
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              background: "#FFFFFF",
              border: "1px solid #DCE3EE",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#315947",
              }}
            >
              03
            </span>
            <h3
              id="landing-pages"
              style={{
                margin: "0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "26px",
                lineHeight: "1.2",
              }}
            >
              High-converting landing pages &amp; productised services
            </h3>
            <p style={{ margin: "0", color: "#3B4A63" }}>
              Fast pages built to turn visitors into clients, for launches, events and SaaS offers.
            </p>
            <ul
              style={{
                margin: "4px 0 0",
                padding: "0 0 0 20px",
                color: "#3B4A63",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li>
                <strong style={{ color: "#1d2520" }}>Performance optimisation</strong> · audits and
                rebuilds of slow, bloated sites to lift load times and conversion rates.
              </li>
              <li>
                <strong style={{ color: "#1d2520" }}>No-code execution</strong> · pixel-perfect,
                responsive marketing pages shipped quickly in Webflow, Framer or Bubble.
              </li>
            </ul>
            <p
              style={{
                margin: "auto 0 0",
                paddingTop: "18px",
                borderTop: "1px solid #DCE3EE",
                fontSize: "15px",
                color: "#5A6880",
              }}
            >
              Delivery:{" "}
              <strong
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                  color: "#315947",
                }}
              >
                From 24 hours
              </strong>
            </p>
          </article>
          <article
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              background: "#FFFFFF",
              border: "1px solid #DCE3EE",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#315947",
              }}
            >
              04
            </span>
            <h3
              id="booking"
              style={{
                margin: "0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "26px",
                lineHeight: "1.2",
              }}
            >
              Local service workhorses &amp; booking engines
            </h3>
            <p style={{ margin: "0", color: "#3B4A63" }}>
              For clinics, renovators, law firms and hospitality venues that want direct bookings,
              not directory fees.
            </p>
            <ul
              style={{
                margin: "4px 0 0",
                padding: "0 0 0 20px",
                color: "#3B4A63",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li>
                <strong style={{ color: "#1d2520" }}>Advanced booking systems</strong> · calendar
                sync, real-time availability, secure upfront deposits and automated SMS reminders.
              </li>
              <li>
                <strong style={{ color: "#1d2520" }}>Hyper-local lead generation</strong> · quotes,
                service requests and site surveys captured securely and passed straight into your
                database.
              </li>
            </ul>
            <p
              style={{
                margin: "auto 0 0",
                paddingTop: "18px",
                borderTop: "1px solid #DCE3EE",
                fontSize: "15px",
                color: "#5A6880",
              }}
            >
              Value:{" "}
              <strong
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                  color: "#315947",
                }}
              >
                More direct bookings, fewer no-shows
              </strong>
            </p>
          </article>
          <article
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              background: "#FFFFFF",
              border: "1px solid #DCE3EE",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#315947",
              }}
            >
              05
            </span>
            <h3
              id="membership"
              style={{
                margin: "0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "26px",
                lineHeight: "1.2",
              }}
            >
              Premium content hubs &amp; membership portals
            </h3>
            <p style={{ margin: "0", color: "#3B4A63" }}>
              Walled-garden communities for creators and publishers moving beyond ad revenue.
            </p>
            <ul
              style={{
                margin: "4px 0 0",
                padding: "0 0 0 20px",
                color: "#3B4A63",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li>
                <strong style={{ color: "#1d2520" }}>Membership communities</strong> · videos,
                newsletters or calculators behind a paywall with Stripe, Memberstack or custom
                Node.js middleware.
              </li>
              <li>
                <strong style={{ color: "#1d2520" }}>User portals</strong> · private areas for
                structured learning tracks, forums and downloadable templates.
              </li>
            </ul>
            <p
              style={{
                margin: "auto 0 0",
                paddingTop: "18px",
                borderTop: "1px solid #DCE3EE",
                fontSize: "15px",
                color: "#5A6880",
              }}
            >
              Value:{" "}
              <strong
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "18px",
                  color: "#315947",
                }}
              >
                Recurring revenue you own
              </strong>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
