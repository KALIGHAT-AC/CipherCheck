import { localStrength } from "../utils/formatters";

const SEG_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
const SEG_LABELS = ["WEAK", "FAIR", "GOOD", "STRONG"];

export default function StrengthMeter({ password, dark }) {
  const { score, checks, label, color, entropy } = localStrength(password);
  const empty = !password;

  // Segmented bar: 4 segments, fill up to score
  const segments = [0, 1, 2, 3];

  const dimColor = dark ? "#1e1e1e" : "#ddd";

  return (
    <div style={{ marginTop: 16 }}>
      {/* Bar header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
          color: dark ? "#555" : "#888", letterSpacing: "0.15em",
        }}>
          STRENGTH
        </span>
        {!empty && (
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
            fontWeight: 700, color: color, letterSpacing: "0.1em",
          }}>
            {label.toUpperCase()} · {entropy} BITS
          </span>
        )}
      </div>

      {/* Segmented bar */}
      <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
        {segments.map(i => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 2,
            background: (!empty && i < score) ? SEG_COLORS[i] : dimColor,
            transition: "background 0.3s ease",
            boxShadow: (!empty && i < score) ? `0 0 6px ${SEG_COLORS[i]}80` : "none",
          }} />
        ))}
      </div>

      {/* Checklist */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px" }}>
        {[
          { key: "length", label: "8+ CHARACTERS" },
          { key: "upper",  label: "UPPERCASE LETTER" },
          { key: "digit",  label: "NUMBER" },
          { key: "symbol", label: "SYMBOL" },
        ].map(({ key, label: lbl }) => {
          const met = checks?.[key] ?? false;
          return (
            <div key={key} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "6px 10px",
              border: `1px solid ${met ? "#22c55e40" : (dark ? "#1e1e1e" : "#e0e0d8")}`,
              borderRadius: 6,
              background: met ? "#22c55e08" : "transparent",
              transition: "all 0.2s",
            }}>
              <span style={{
                width: 14, height: 14,
                border: `1.5px solid ${met ? "#22c55e" : (dark ? "#333" : "#ccc")}`,
                borderRadius: 3,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: met ? "#22c55e" : "transparent",
                transition: "all 0.2s", flexShrink: 0,
              }}>
                {met && <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3L3 5L7 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                color: met ? (dark ? "#22c55e" : "#16a34a") : (dark ? "#444" : "#aaa"),
                letterSpacing: "0.08em", fontWeight: met ? 600 : 400,
                transition: "color 0.2s",
              }}>
                {lbl}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
