import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Copy, RefreshCw, Shield, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import StrengthMeter from "../components/StrengthMeter";
import TerminalPanel from "../components/TerminalPanel";
import { usePasswordAnalysis } from "../hooks/usePasswordAnalysis";
import { generateStrongPassword, scoreToColor, scoreToVerdict } from "../utils/formatters";

export default function AnalyzerPage({ dark, toggleDark }) {
  const [password, setPassword]   = useState("");
  const [showPw,   setShowPw]     = useState(false);
  const [copied,   setCopied]     = useState(false);

  const { analyze, reset, status, result, error } = usePasswordAnalysis();
  const isLoading = status === "loading";

  const c = {
    text:    dark ? "#fff"    : "#0a0a0a",
    muted:   dark ? "#666"    : "#888",
    dim:     dark ? "#333"    : "#ccc",
    card:    dark ? "#111"    : "#fff",
    cardBor: dark ? "#1e1e1e" : "#e0e0d8",
    inputBg: dark ? "#0d0d0d" : "#f8f8f4",
    statBg:  dark ? "#0f0f0f" : "#f0f0ec",
    statBor: dark ? "#1a1a1a" : "#e0e0d8",
  };

  const handleChange = (e) => {
    setPassword(e.target.value);
    if (status !== "idle") reset();
  };

  const handleAnalyze = () => {
    if (!password.trim() || isLoading) return;
    analyze(password);
  };

  const handleGenerate = () => {
    const pw = generateStrongPassword(20);
    setPassword(pw);
    setShowPw(true);
    if (status !== "idle") reset();
  };

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleClear = () => {
    setPassword("");
    setShowPw(false);
    reset();
  };

  // Result display values
  const resScore    = result?.overall_score;
  const resBreached = result?.dictionary_attack?.breached;
  const verdictCol  = result ? scoreToColor(resScore, resBreached) : "#22c55e";
  const verdictLbl  = result ? scoreToVerdict(resScore, resBreached) : null;

  return (
    <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
      <Navbar dark={dark} toggleDark={toggleDark} />

      {/* Page title */}
      <div style={{ paddingTop: 90, paddingBottom: 24, paddingLeft: 48, paddingRight: 48, maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#22c55e", letterSpacing: "0.2em", marginBottom: 8 }}>
          // ASSESSMENT DASHBOARD
        </div>
        <h1 style={{
          fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900,
          color: c.text, margin: 0, lineHeight: 1,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          RUN THE SIMULATION.
        </h1>
      </div>

      {/* Main 2-col layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 20, padding: "0 48px 60px", maxWidth: 1400, margin: "0 auto" }}>

        {/* ── Left column: input + stats ────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Input card */}
          <div style={{
            background: c.card, border: `1px solid ${c.cardBor}`,
            borderRadius: 12, padding: 24,
          }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: c.muted, letterSpacing: "0.15em", marginBottom: 10 }}>
              CANDIDATE PASSWORD
            </div>

            {/* Password input */}
            <div style={{ position: "relative" }}>
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={handleChange}
                onKeyDown={e => e.key === "Enter" && handleAnalyze()}
                placeholder="Enter or generate a password…"
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
                style={{
                  width: "100%", boxSizing: "border-box",
                  background: c.inputBg,
                  border: `1px solid ${password && status === "success" ? (resBreached ? "#ef444460" : "#22c55e60") : c.cardBor}`,
                  borderRadius: 8, padding: "14px 90px 14px 14px",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 15,
                  color: c.text, outline: "none", transition: "border-color 0.25s",
                }}
                onFocus={e => { if (status !== "success") e.target.style.borderColor = "#22c55e80"; }}
                onBlur={e => { if (status !== "success") e.target.style.borderColor = c.cardBor; }}
              />
              {/* Eye + copy icons */}
              <div style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 4 }}>
                <button onClick={() => setShowPw(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, color: c.muted, borderRadius: 4 }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <button onClick={handleCopy} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, color: copied ? "#22c55e" : c.muted, borderRadius: 4 }}>
                  <Copy size={16} />
                </button>
              </div>
            </div>

            {/* Strength meter */}
            <AnimatePresence>
              {password && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}>
                  <StrengthMeter password={password} dark={dark} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {/* Simulate Attack */}
              <button
                onClick={handleAnalyze}
                disabled={!password.trim() || isLoading}
                style={{
                  flex: 1,
                  background: (!password || isLoading) ? (dark ? "#1a1a1a" : "#e8e8e0") : "#22c55e",
                  color: (!password || isLoading) ? c.muted : "#000",
                  border: "none", borderRadius: 8, padding: "13px 16px",
                  fontFamily: "'JetBrains Mono', monospace", fontWeight: 700,
                  fontSize: 12, letterSpacing: "0.1em",
                  cursor: (!password || isLoading) ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  transition: "all 0.2s",
                  boxShadow: (!password || isLoading) ? "none" : "0 0 20px #22c55e50",
                }}
              >
                <Shield size={14} />
                {isLoading ? "ANALYZING…" : "SIMULATE ATTACK"}
              </button>

              {/* Generate Strong */}
              <button
                onClick={handleGenerate}
                style={{
                  padding: "13px 16px",
                  background: "transparent",
                  border: `1px solid ${c.cardBor}`,
                  borderRadius: 8, cursor: "pointer", color: c.muted,
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                  letterSpacing: "0.08em",
                  display: "flex", alignItems: "center", gap: 7,
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#22c55e80"; e.currentTarget.style.color = c.text; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.cardBor; e.currentTarget.style.color = c.muted; }}
              >
                <Sparkles size={14} />
                GENERATE STRONG PASSWORD
              </button>

              {/* Clear */}
              <button
                onClick={handleClear}
                style={{
                  padding: "13px 16px",
                  background: "transparent",
                  border: `1px solid ${c.cardBor}`,
                  borderRadius: 8, cursor: "pointer", color: c.muted,
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                  letterSpacing: "0.08em",
                  display: "flex", alignItems: "center", gap: 7,
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#ef444480"; e.currentTarget.style.color = "#ef4444"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.cardBor; e.currentTarget.style.color = c.muted; }}
              >
                <RefreshCw size={14} />
                CLEAR
              </button>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                marginTop: 12, padding: "10px 14px", borderRadius: 8,
                background: "#ef444412", border: "1px solid #ef444430",
                fontFamily: "monospace", fontSize: 12, color: "#ef4444",
              }}>
                ⚠ {error}
              </div>
            )}
          </div>

          {/* Stats strip — length / pool / entropy */}
          <AnimatePresence>
            {password && (
              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}
              >
                {[
                  { label: "LENGTH",    value: password.length },
                  { label: "POOL SIZE", value: getPool(password) },
                  { label: "ENTROPY",   value: getEntropy(password) + "b" },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    background: c.card, border: `1px solid ${c.cardBor}`,
                    borderRadius: 10, padding: "14px 18px",
                  }}>
                    <div style={{ fontFamily: "monospace", fontSize: 10, color: c.muted, letterSpacing: "0.15em", marginBottom: 6 }}>{label}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 24, fontWeight: 800, color: c.text }}>{value}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right column: terminal panel ──────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <TerminalPanel dark={dark} password={password} status={status} result={result} />
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{
        textAlign: "center", padding: "0 48px 40px",
        fontFamily: "monospace", fontSize: 11, color: dark ? "#333" : "#bbb",
      }}>
        ⚠ For Project Competetion. Never submit real credentials to any online tool.
      </div>
    </div>
  );
}

// Inline helpers for stat strip
function getPool(pw) {
  let p = 0;
  if (/[a-z]/.test(pw)) p += 26;
  if (/[A-Z]/.test(pw)) p += 26;
  if (/[0-9]/.test(pw)) p += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) p += 32;
  return p || 26;
}
function getEntropy(pw) {
  const R = getPool(pw);
  return (pw.length * Math.log2(R)).toFixed(1);
}
