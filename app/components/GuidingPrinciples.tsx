export default function GuidingPrinciples() {
  return (
    <div
      data-scroll-reveal="true"
      style={{
        position: "relative",
        zIndex: "2",
        maxWidth: "1120px",
        margin: "28px auto 0",
        background: "#FFFFFF",
        borderRadius: "24px",
        boxShadow: "none",
        padding: "28px 32px 32px",
      }}
    >
      <h2
        style={{
          margin: "0",
          textAlign: "center",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "22px",
          fontWeight: "600",
        }}
      >
        My guiding principles
      </h2>
      <ol
        className="gp-list"
        style={{
          margin: "22px 0 0",
          padding: "0",
          listStyle: "none",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "16px 28px",
        }}
      >
        <li
          style={{
            flex: "1 1 200px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
          }}
        >
          <span
            className="gp-num"
            aria-hidden="true"
            style={{
              flex: "none",
              width: "36px",
              height: "36px",
              borderRadius: "18px",
              background: "#315947",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
            }}
          ></span>
          <strong style={{ color: "#1d2520" }}>Deliver on time, every time.</strong>
        </li>
        <li
          style={{
            flex: "1 1 200px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
            color: "#24364F",
          }}
        >
          <span
            className="gp-num"
            aria-hidden="true"
            style={{
              flex: "none",
              width: "36px",
              height: "36px",
              borderRadius: "18px",
              background: "#eae6de",
              color: "#315947",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
            }}
          ></span>
          Solve the real business problem.
        </li>
        <li
          style={{
            flex: "1 1 200px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
            color: "#24364F",
          }}
        >
          <span
            className="gp-num"
            aria-hidden="true"
            style={{
              flex: "none",
              width: "36px",
              height: "36px",
              borderRadius: "18px",
              background: "#eae6de",
              color: "#315947",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
            }}
          ></span>
          Design that works for everyone.
        </li>
        <li
          style={{
            flex: "1 1 200px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
            color: "#24364F",
          }}
        >
          <span
            className="gp-num"
            aria-hidden="true"
            style={{
              flex: "none",
              width: "36px",
              height: "36px",
              borderRadius: "18px",
              background: "#eae6de",
              color: "#315947",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
            }}
          ></span>
          Build value that lasts.
        </li>
      </ol>
    </div>
  );
}
