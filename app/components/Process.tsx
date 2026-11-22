export default function Process() {
  return (
    <section id="process" style={{ padding: "56px 0" }}>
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
          HOW WE WORK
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
          From first call to launch in four steps.
        </h2>
        <ol
          className="step-list"
          style={{
            margin: "40px 0 0",
            padding: "0",
            listStyle: "none",
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <li
            style={{
              flex: "1 1 240px",
              minWidth: "0",
              borderTop: "3px solid #315947",
              paddingTop: "20px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#315947",
                fontSize: "14px",
              }}
              className="step-num"
              aria-hidden="true"
            ></span>
            <h3
              style={{
                margin: "8px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "22px",
              }}
            >
              Discover
            </h3>
            <p style={{ margin: "8px 0 0", color: "#3B4A63" }}>
              We talk through the business problem, your users and what success looks like.
            </p>
          </li>
          <li
            style={{
              flex: "1 1 240px",
              minWidth: "0",
              borderTop: "3px solid #315947",
              paddingTop: "20px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#315947",
                fontSize: "14px",
              }}
              className="step-num"
              aria-hidden="true"
            ></span>
            <h3
              style={{
                margin: "8px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "22px",
              }}
            >
              Design
            </h3>
            <p style={{ margin: "8px 0 0", color: "#3B4A63" }}>
              Wireframes and polished visuals you can click through before a line of code is
              written.
            </p>
          </li>
          <li
            style={{
              flex: "1 1 240px",
              minWidth: "0",
              borderTop: "3px solid #315947",
              paddingTop: "20px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#315947",
                fontSize: "14px",
              }}
              className="step-num"
              aria-hidden="true"
            ></span>
            <h3
              style={{
                margin: "8px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "22px",
              }}
            >
              Build
            </h3>
            <p style={{ margin: "8px 0 0", color: "#3B4A63" }}>
              Development in short cycles with regular demos, on the stack that fits the job.
            </p>
          </li>
          <li
            style={{
              flex: "1 1 240px",
              minWidth: "0",
              borderTop: "3px solid #315947",
              paddingTop: "20px",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#315947",
                fontSize: "14px",
              }}
              className="step-num"
              aria-hidden="true"
            ></span>
            <h3
              style={{
                margin: "8px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "22px",
              }}
            >
              Launch &amp; grow
            </h3>
            <p style={{ margin: "8px 0 0", color: "#3B4A63" }}>
              Testing, go-live, handover and optional ongoing support as you scale.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
