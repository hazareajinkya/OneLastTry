"use client";
import { FaBars, FaUser } from "react-icons/fa";

const Navbar = () => (
  <nav
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "60px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "rgba(0,0,0,0.25)",
      zIndex: 20,
      padding: "0 32px"
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <FaBars color="#fff" size={22} />
      <span style={{ color: "#fff", fontSize: 18, fontWeight: 500, marginLeft: 8 }}>Gifts</span>
    </div>
    <div
      style={{
        color: "#fff",
        fontFamily: "'Trebuchet MS'",
        fontWeight: 700,
        fontSize: 28,
        letterSpacing: 2,
        textAlign: "center",
        flex: 1,
        position: "absolute",
        left: 0,
        right: 0,
        margin: "auto",
        width: "fit-content",
        pointerEvents: "none",
      }}
    >
      HAPPY BIRTHDAY 
    </div>
    <div style={{ color: "#fff" }}>
      <FaUser size={22} />
    </div>
  </nav>
);

export default Navbar; 