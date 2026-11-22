export default function Why() {
  return (
    <section id="why" style={{ background: "#eae6de", padding: "88px 0 96px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px 64px",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <h2
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              margin: "0",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(34px, 3.8vw, 52px)",
              lineHeight: "1.08",
              letterSpacing: "-0.02em",
              maxWidth: "520px",
            }}
          >
            What I bring
          </h2>
          <p
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              margin: "8px 0 0",
              fontSize: "18px",
              color: "#3B4A63",
              maxWidth: "560px",
            }}
          >
            Design, development and practical support from the first brief through to launch and
            beyond.
          </p>
        </div>
        <div className="capability-grid">
          <article className="capability-card">
            <span className="capability-tag">Development</span>
            <h3>Build for change</h3>
            <p>
              I build fast websites and web apps with <strong>MERN and JAMstack</strong>, with room
              to grow as your needs change.
            </p>
            <a href="#stack">
              See my stack <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="capability-card">
            <span className="capability-tag">Product design</span>
            <h3>Carry design through to launch</h3>
            <p>
              I take your project from <strong>first sketch to launch</strong>, carrying the design
              through into the build.
            </p>
            <a href="#process">
              How I work <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="capability-card">
            <span className="capability-tag">Automation</span>
            <h3>Automate where it saves time</h3>
            <p>
              I build <strong>chatbots, custom dashboards and automated lead workflows</strong> that
              reduce manual work.
            </p>
            <a href="#ai-apps">
              Explore AI services <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="capability-card">
            <span className="capability-tag">Performance</span>
            <h3>Measure performance</h3>
            <p>
              I <strong>audit load times</strong>, fix bottlenecks and share before-and-after
              results.
            </p>
            <a href="#speed">
              See delivery times <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="capability-card">
            <span className="capability-tag">Agency support</span>
            <h3>Fit into your workflow</h3>
            <p>
              I fit into your agency’s workflow and bring in <strong>my MyQuickServe team</strong>{" "}
              when the project needs extra capacity.
            </p>
            <a href="#stack">
              See the team’s stack <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="capability-card">
            <span className="capability-tag">Website care</span>
            <h3 id="website-operations">Plan for life after launch</h3>
            <p>
              I handle <strong>content updates, maintenance and troubleshooting</strong> after
              launch. I also check that key features like forms and bookings still work.
            </p>
            <a href="#contact">
              Ask about support <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
