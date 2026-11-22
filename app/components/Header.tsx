import Link from "next/link";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header
      style={{
        position: "relative",
        zIndex: "2",
        maxWidth: "1120px",
        margin: "0 auto -38px",
        background: "#FFFFFF",
        borderRadius: "22px",
        boxShadow: "none",
        padding: "12px 14px 12px 22px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px 24px",
      }}
    >
      <a
        href="#top"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
          color: "#1d2520",
        }}
      >
        <span
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            background: "#315947",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: "700",
            fontSize: "17px",
            color: "#FFFFFF",
            position: "relative",
          }}
        >
          DC
          <span
            style={{
              position: "absolute",
              right: "-3px",
              bottom: "-3px",
              width: "12px",
              height: "12px",
              borderRadius: "6px",
              background: "#a9c2ab",
              border: "2px solid #FFFFFF",
            }}
          ></span>
        </span>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: "600",
            fontSize: "18px",
          }}
        >
          Divine Chris-Korie
        </span>
      </a>
      <NavLinks id="main-nav" />
      <MobileMenu>
        <NavLinks id="mobile-nav" />
      </MobileMenu>
    </header>
  );
}
