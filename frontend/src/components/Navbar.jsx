import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Download } from "lucide-react";

export default function Navbar({ dark, toggleDark }) {
  const { pathname } = useLocation();

  const base = {
    position: "fixed", top: 0, left: 0, right: 0,
    zIndex: 100, height: 52,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 28px",
    background: dark ? "rgba(10,10,10,0.9)" : "rgba(245,245,240,0.92)",
    borderBottom: `1px solid ${dark ? "#1e1e1e" : "#d8d8d0"}`,
    backdropFilter: "blur(16px)",
  };

  const logoStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 700,
    fontSize: 14,
    color: dark ? "#fff" : "#0a0a0a",
    textDecoration: "none",
    display: "flex", alignItems: "center", gap: 8,
  };

  const linkStyle = (active) => ({
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    fontWeight: active ? 700 : 400,
    color: active ? (dark ? "#fff" : "#0a0a0a") : (dark ? "#555" : "#888"),
    textDecoration: "none",
    letterSpacing: "0.1em",
    transition: "color 0.2s",
  });

  const toggleStyle = {
    background: "none", border: "none", cursor: "pointer",
    color: dark ? "#555" : "#888",
    padding: 8, borderRadius: 6,
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "color 0.2s",
  };

  return (
    <nav style={base}>
      <Link to="/" style={logoStyle}>
        <span style={{ color: "#22c55e" }}>{">"}_</span>
        <span>CIPHERCHECK</span>
        <span style={{ color: dark ? "#333" : "#bbb", fontWeight: 400 }}>/ V1.0</span>
      </Link>

      <div className="navbar-actions" style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <a
          className="navbar-download"
          href="/ciphercheck-mobile-app.txt"
          download="ciphercheck-mobile-app.txt"
          aria-label="Download Mobile App"
          title="Download Mobile App"
        >
          <Download size={14} aria-hidden="true" />
          <span>DOWNLOAD MOBILE APP</span>
        </a>
        <Link to="/" style={linkStyle(pathname === "/")}>HOME</Link>
        <Link to="/analyze" style={linkStyle(pathname === "/analyze")}>ANALYZER</Link>
        <button style={toggleStyle} onClick={toggleDark} aria-label="Toggle theme">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </nav>
  );
}
