import { useState, useEffect, useRef } from "react";
import { formatBigNumber } from "../utils/formatters";

/**
 * TerminalPanel — the right-side shell console (sim.py style)
 * Shows animated typing output of the analysis process.
 */
export default function TerminalPanel({ dark, password, status, result }) {
  const [lines, setLines] = useState([]);
  const [phase, setPhase] = useState("idle"); // idle | ready | running | done
  const bottomRef = useRef(null);
  const timeoutsRef = useRef([]);

  const green = "#22c55e";
  const dim   = dark ? "#555" : "#777";
  const txt   = dark ? "#ccc" : "#ddd";

  // When password changes, update the "target" line
  useEffect(() => {
    if (!password) {
      setLines([]);
      setPhase("idle");
      return;
    }
    const masked = "•".repeat(Math.min(password.length, 20));
    const initLines = [
      { type: "cmd",  text: "load_dictionary rockyou-top-100k.txt" },
      { type: "info", text: "→ 100,000 hashes indexed." },
      { type: "cmd",  text: `target = "${masked}" (${password.length} chars)` },
    ];

    if (status === "idle" || status === "error") {
      setLines([
        ...initLines,
        { type: "await", text: `awaiting command… press `, highlight: "SIMULATE ATTACK", tail: " to begin." },
      ]);
      setPhase("ready");
    }
  }, [password, status]);

  // When loading starts
  useEffect(() => {
    if (status !== "loading") return;
    setPhase("running");
    const masked = "•".repeat(Math.min((password || "").length, 20));
    const base = [
      { type: "cmd",  text: "load_dictionary rockyou-top-100k.txt" },
      { type: "info", text: "→ 100,000 hashes indexed." },
      { type: "cmd",  text: `target = "${masked}" (${(password || "").length} chars)` },
    ];

    const steps = [
      { delay: 0,   line: { type: "cmd",  text: "run dict_attack.py --mode=exact" } },
      { delay: 300, line: { type: "info", text: "→ scanning 100,000 entries…" } },
      { delay: 700, line: { type: "cmd",  text: "run entropy_calc.py" } },
      { delay: 1100,line: { type: "info", text: "→ computing character pool…" } },
      { delay: 1500,line: { type: "info", text: "→ applying Shannon formula…" } },
      { delay: 1900,line: { type: "cmd",  text: "run brute_sim.py --gpu=RTX4090" } },
      { delay: 2300,line: { type: "info", text: "→ 1.0e11 guesses/sec baseline set." } },
      { delay: 2700,line: { type: "info", text: "→ projecting crack time…" } },
    ];

    setLines(base);
    steps.forEach(({ delay, line }) => {
      const t = setTimeout(() => setLines((prev) => [...prev, line]), delay);
      timeoutsRef.current.push(t);
    });

    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, [status]);

  // When result arrives
  useEffect(() => {
    if (status !== "success" || !result) return;
    setPhase("done");
    const isBreached = result.dictionary_attack?.breached;
    const score = result.overall_score;
    const time = result.brute_force_attack?.human_readable_time;

    const t1 = setTimeout(() => {
      setLines(prev => [
        ...prev,
        { type: "divider" },
        { type: "verdict", breached: isBreached, score },
        { type: "stat", label: "Score",   value: score },
        { type: "stat", label: "Entropy", value: `${result.entropy_bits} bits` },
        { type: "stat", label: "Pool",    value: `${result.pool_size} chars` },
        { type: "stat", label: "Combos",  value: formatBigNumber(result.brute_force_attack?.combinations) },
        { type: "time", value: time },
        { type: "divider" },
      ]);

      if (result.recommendations?.length) {
        const t2 = setTimeout(() => {
          setLines(prev => [
            ...prev,
            { type: "label", text: "RECOMMENDATIONS" },
            ...result.recommendations.map(r => ({ type: "rec", text: r })),
            { type: "prompt" },
          ]);
        }, 300);
        timeoutsRef.current.push(t2);
      } else {
        const t2 = setTimeout(() => setLines(prev => [...prev, { type: "prompt" }]), 300);
        timeoutsRef.current.push(t2);
      }
    }, 200);
    timeoutsRef.current.push(t1);

    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, [status, result]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  return (
    <div style={{
      background: dark ? "#0d0d0d" : "#111",
      border: `1px solid ${dark ? "#22c55e40" : "#22c55e60"}`,
      borderRadius: 10, overflow: "hidden",
      display: "flex", flexDirection: "column", height: "100%", minHeight: 420,
    }}>
      {/* Title bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 16px",
        borderBottom: `1px solid ${dark ? "#1e1e1e" : "#222"}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
          <span style={{ fontFamily: "monospace", fontSize: 11, color: green, letterSpacing: "0.1em" }}>CIPHERCHECK@SHELL ~</span>
        </div>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: dim }}>SIM.PY</span>
      </div>

      {/* Terminal body */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "14px 16px",
        fontFamily: "'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.7,
      }}>
        {phase === "idle" && (
          <div style={{ color: dim }}>
            $ READY. TYPE TO BEGIN<span className="cursor" />
          </div>
        )}

        {lines.map((line, i) => {
          if (line.type === "cmd") return (
            <div key={i} style={{ color: "#ccc" }}>
              <span style={{ color: green }}>$</span> {line.text}
            </div>
          );
          if (line.type === "info") return (
            <div key={i} style={{ color: dim }}>{"→ "}{line.text.replace("→ ", "")}</div>
          );
          if (line.type === "await") return (
            <div key={i} style={{ color: dim }}>
              {line.text}<span style={{ color: green, fontWeight: 700 }}>{line.highlight}</span>{line.tail}
            </div>
          );
          if (line.type === "divider") return (
            <div key={i} style={{ borderTop: `1px solid #222`, margin: "8px 0" }} />
          );
          if (line.type === "verdict") {
            const isBreached = line.breached;
            const col = isBreached ? "#ef4444" : line.score === "Very Strong" ? "#22c55e" : line.score === "Strong" ? "#22c55e" : line.score === "Moderate" ? "#eab308" : "#ef4444";
            const label = isBreached ? "COMPROMISED" : line.score === "Very Strong" ? "FORTRESS" : line.score === "Strong" ? "SECURE" : line.score === "Moderate" ? "MODERATE" : "VULNERABLE";
            return (
              <div key={i} style={{
                border: `1px solid ${col}40`,
                borderRadius: 8, padding: "10px 14px", margin: "8px 0",
                background: `${col}08`,
              }}>
                <div style={{ fontSize: 10, color: dim, letterSpacing: "0.15em", marginBottom: 4 }}>VERDICT</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: col, textShadow: `0 0 20px ${col}` }}>{label}</div>
              </div>
            );
          }
          if (line.type === "stat") return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", color: "#999", fontSize: 11 }}>
              <span>{line.label}</span>
              <span style={{ color: "#eee", fontWeight: 600 }}>{line.value}</span>
            </div>
          );
          if (line.type === "time") return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span style={{ color: dim, fontSize: 11 }}>TIME-TO-CRACK</span>
              <span style={{ color: green, fontWeight: 700, fontSize: 13 }}>{line.value}</span>
            </div>
          );
          if (line.type === "label") return (
            <div key={i} style={{ color: dim, fontSize: 10, letterSpacing: "0.15em", marginTop: 8 }}>{line.text}</div>
          );
          if (line.type === "rec") return (
            <div key={i} style={{ color: "#bbb", fontSize: 11, paddingLeft: 4, marginTop: 4 }}>
              <span style={{ color: green }}>{">"}</span> {line.text}
            </div>
          );
          if (line.type === "prompt") return (
            <div key={i} style={{ color: dim, marginTop: 8 }}>
              $ <span className="cursor" />
            </div>
          );
          return null;
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
