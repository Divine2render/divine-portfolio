import Link from "next/link";

export default function Credentials() {
  return (
    <section
      aria-label="Credentials"
      style={{ background: "#FFFFFF", borderBottom: "1px solid #DCE3EE" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "28px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px 48px",
          justifyContent: "space-between",
          fontSize: "15px",
          color: "#3B4A63",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            aria-hidden="true"
            style={{ width: "8px", height: "8px", borderRadius: "4px", background: "#315947" }}
          ></span>
          <span>
            <strong style={{ color: "#1d2520" }}>UK-trained</strong> developer, based in North East
            England
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            aria-hidden="true"
            style={{ width: "8px", height: "8px", borderRadius: "4px", background: "#315947" }}
          ></span>
          <span>
            <strong style={{ color: "#1d2520" }}>Product &amp; UI/UX designer</strong> · visuals are
            never a problem
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            aria-hidden="true"
            style={{ width: "8px", height: "8px", borderRadius: "4px", background: "#315947" }}
          ></span>
          <a
            href="https://www.myquickservedigital.co.uk/"
            style={{ color: "#1d2520", textUnderlineOffset: "3px" }}
          >
            <strong>Creative Director</strong>, MyQuickServe Digital Solutions
          </a>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            aria-hidden="true"
            style={{
              flex: "none",
              width: "8px",
              height: "8px",
              borderRadius: "4px",
              background: "#315947",
            }}
          ></span>
          <span>
            <Link
              href="/operations"
              style={{ color: "#1d2520", fontWeight: "700", textUnderlineOffset: "3px" }}
            >
              Business operations support
            </Link>{" "}
            · alongside your website
          </span>
        </div>
      </div>
    </section>
  );
}
