export default function DesignerDeveloper() {
  return (
    <section style={{ padding: "56px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            background: "#ede8df",
            borderRadius: "24px",
            padding: "clamp(28px, 4vw, 56px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div style={{ flex: "999 1 480px", minWidth: "0" }}>
            <p
              style={{
                margin: "0",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#315947",
                fontWeight: "500",
              }}
            >
              DESIGN + CODE, ONE PERSON
            </p>
            <h2
              style={{
                margin: "10px 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(28px, 3vw, 40px)",
                lineHeight: "1.15",
              }}
            >
              Visuals are never the bottleneck.
            </h2>
            <p style={{ margin: "16px 0 0", fontSize: "18px", color: "#24364F" }}>
              Before I wrote production code, I designed products. I'm Lead Product Designer at
              Flexxme Technologies · so I can take your project from wireframe and brand feel to a
              polished, working build without losing anything between design and development.
            </p>
          </div>
          <ul
            style={{
              flex: "1 1 300px",
              minWidth: "0",
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "14px",
                padding: "16px 20px",
                fontWeight: "500",
              }}
            >
              UI/UX &amp; product design
            </li>
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "14px",
                padding: "16px 20px",
                fontWeight: "500",
              }}
            >
              AI product design
            </li>
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "14px",
                padding: "16px 20px",
                fontWeight: "500",
              }}
            >
              Design systems that developers can ship
            </li>
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "14px",
                padding: "16px 20px",
                fontWeight: "500",
              }}
            >
              Conversion-focused layouts
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
