import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const MODULES = [
  {
    num: "01",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a5 5 0 0 1 5 5v3H7V7a5 5 0 0 1 5-5z"/><rect x="3" y="10" width="18" height="12" rx="2"/>
      </svg>
    ),
    title: "Real-time Entropy Scoring",
    desc: "Shannon entropy calculated on every keystroke. Segmented meter reveals exactly where your password sits on the strength spectrum.",
  },
  {
    num: "02",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>
      </svg>
    ),
    title: "Dictionary Attack Simulation",
    desc: "Your candidate is matched against 100,000 breached passwords from the rockyou corpus — the first thing a real attacker tries.",
  },
  {
    num: "03",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Brute-Force Time Estimation",
    desc: "Projected cracking time on an RTX 4090 baseline (100B guesses/sec). Results humanised from milliseconds to quintillion years.",
  },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item    = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function LandingPage({ dark, toggleDark }) {
  const navigate = useNavigate();

  const c = {
    text:    dark ? "#fff"    : "#0a0a0a",
    muted:   dark ? "#666"    : "#888",
    dim:     dark ? "#333"    : "#ccc",
    card:    dark ? "#111"    : "#fff",
    cardBor: dark ? "#1e1e1e" : "#e0e0d8",
    panelBg: dark ? "#0f0f0f" : "#111",
  };

  return (
    <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
      <Navbar dark={dark} toggleDark={toggleDark} />

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section style={{ paddingTop: 120, paddingBottom: 80, paddingLeft: 48, paddingRight: 48, maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 60, alignItems: "start" }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* Status badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
              color: "#22c55e", letterSpacing: "0.15em",
              marginBottom: 32,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", display: "inline-block" }} />
              SYSTEM ONLINE — THREAT MODEL: OFFLINE GPU (100B G/S)
            </div>

            {/* Big headline */}
            <h1 style={{
              fontSize: "clamp(52px, 7vw, 88px)", fontWeight: 900,
              lineHeight: 1, margin: "0 0 24px",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              color: c.text,
            }}>
              IS YOUR<br />
              PASSWORD<br />
              <span style={{ color: "#22c55e" }} className="glitch">A TARGET?</span>
            </h1>

            <p style={{
              fontSize: 16, lineHeight: 1.7, color: c.muted,
              maxWidth: 560, marginBottom: 40,
            }}>
              Enterprise-grade password security analyzer. Instantly evaluate complexity,
              simulate dictionary attacks against 100k of the most breached credentials, and
              calculate brute-force time-to-crack against modern GPU hardware.
            </p>

            <div style={{ display: "flex", gap: 16 }}>
              <button
                onClick={() => navigate("/analyze")}
                style={{
                  background: "#22c55e", color: "#000",
                  border: "none", borderRadius: 8, padding: "14px 28px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700, fontSize: 13, letterSpacing: "0.1em",
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                  boxShadow: "0 0 24px #22c55e60", transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#16a34a"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#22c55e"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                LAUNCH ANALYZER →
              </button>
              <button
                onClick={() => document.getElementById("modules").scrollIntoView({ behavior: "smooth" })}
                style={{
                  background: "transparent",
                  color: c.muted,
                  border: `1px solid ${c.cardBor}`,
                  borderRadius: 8, padding: "14px 28px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13, letterSpacing: "0.1em",
                  cursor: "pointer", transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#22c55e80"; e.currentTarget.style.color = c.text; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.cardBor; e.currentTarget.style.color = c.muted; }}
              >
                SEE MODULES
              </button>
            </div>
          </motion.div>

          {/* Right — Live Intel panel */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div style={{
              background: c.panelBg,
              border: `1px solid ${dark ? "#2a2a2a" : "#333"}`,
              borderRadius: 12, overflow: "hidden",
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "12px 18px",
                borderBottom: `1px solid ${dark ? "#1e1e1e" : "#222"}`,
              }}>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: "#999", letterSpacing: "0.1em" }}>LIVE INTEL</span>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "monospace", fontSize: 11, color: "#22c55e" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e", display: "inline-block" }} />
                  ACTIVE
                </span>
              </div>
              <div style={{ padding: "16px 18px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                {[
                  ["Dictionary size",   "100,000"],
                  ["GPU guesses / sec", "1.0e11"],
                  ["Entropy model",     "Shannon / log₂(R)"],
                  ["Hardware baseline", "RTX 4090"],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: `1px solid ${dark ? "#1a1a1a" : "#1e1e1e"}`,
                    color: "#888",
                  }}>
                    <span>{k}</span>
                    <span style={{ color: "#ddd", fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
                <div style={{ marginTop: 16, color: "#555", fontSize: 11 }}>
                  $ READY. TYPE TO BEGIN<span className="cursor" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Modules section ────────────────────────────────────── */}
      <section id="modules" style={{ padding: "80px 48px", borderTop: `1px solid ${c.cardBor}`, maxWidth: 1400, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#22c55e", letterSpacing: "0.2em", marginBottom: 12 }}>
            // MODULES
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: c.text, margin: 0, lineHeight: 1.1 }}>
              THREE ATTACK<br />VECTORS. ONE REPORT.
            </h2>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.muted }}>03 / MODULES</span>
          </div>
        </motion.div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}
        >
          {MODULES.map(({ num, icon, title, desc }) => (
            <motion.div key={num} variants={item} style={{
              background: c.card,
              border: `1px solid ${c.cardBor}`,
              borderRadius: 12, padding: 24,
              transition: "border-color 0.25s",
              cursor: "default",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#22c55e50"}
              onMouseLeave={e => e.currentTarget.style.borderColor = c.cardBor}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{ padding: 10, background: "#22c55e12", borderRadius: 8 }}>{icon}</div>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: c.muted }}>{num}</span>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: c.text, margin: "0 0 8px" }}>{title}</h3>
              <p style={{ fontSize: 13, color: c.muted, lineHeight: 1.6, margin: 0 }}>{desc}</p>
              <div style={{ marginTop: 20, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#22c55e", letterSpacing: "0.1em" }}>
                // MODULE ACTIVE
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CTA section ────────────────────────────────────────── */}
      <section style={{
        textAlign: "center", padding: "100px 48px",
        borderTop: `1px solid ${c.cardBor}`,
      }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.muted, letterSpacing: "0.2em", marginBottom: 20 }}>
          // READY?
        </div>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: c.text, margin: "0 0 36px", lineHeight: 1.1 }}>
          AUDIT A PASSWORD<br />IN 3 SECONDS.
        </h2>
        <button
          onClick={() => navigate("/analyze")}
          style={{
            background: "#22c55e", color: "#000",
            border: "none", borderRadius: 8,
            padding: "16px 40px",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700, fontSize: 14, letterSpacing: "0.12em",
            cursor: "pointer", boxShadow: "0 0 30px #22c55e50",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#16a34a"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#22c55e"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          LAUNCH ANALYZER →
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 48px",
        borderTop: `1px solid ${c.cardBor}`,
        fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.muted,
      }}>
        <span>© CIPHERCHECK / 2026</span>
        <span>CLIENT-SIDE + FASTAPI · NO PASSWORDS LOGGED</span>
      </footer>
    </div>
  );
}
