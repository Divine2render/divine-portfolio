import ServicesDropdown from "./ServicesDropdown";

export default function NavLinks({ id }: { id: string }) {
  return (
    <nav
      id={id}
      aria-label="Main"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "4px 26px",
        fontSize: "15px",
      }}
    >
      <ServicesDropdown />
      <a href="#about" style={{ color: "#24364F", textDecoration: "none" }}>
        About
      </a>
      <a href="#why" style={{ color: "#24364F", textDecoration: "none" }}>
        Why me
      </a>
      <a href="#stack" style={{ color: "#24364F", textDecoration: "none" }}>
        Stack
      </a>
      <a href="#speed" style={{ color: "#24364F", textDecoration: "none" }}>
        Delivery
      </a>
      <a
        href="#booking-form"
        style={{
          display: "inline-flex",
          alignItems: "center",
          minHeight: "44px",
          padding: "0 20px",
          borderRadius: "12px",
          background: "#315947",
          color: "#FFFFFF",
          fontWeight: "600",
          textDecoration: "none",
        }}
      >
        Book me
      </a>
    </nav>
  );
}
