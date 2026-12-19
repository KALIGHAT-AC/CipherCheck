export function formatBigNumber(n) {
  if (!isFinite(n) || n === undefined) return "∞";
  if (n >= 1e35) return `${(n / 1e35).toFixed(2)}e35`;
  if (n >= 1e18) return `${(n / 1e18).toFixed(1)} Quintillion`;
  if (n >= 1e15) return `${(n / 1e15).toFixed(2)}e15`;
  if (n >= 1e12) return `${(n / 1e12).toFixed(1)} Trillion`;
  if (n >= 1e9)  return `${(n / 1e9).toFixed(1)} Billion`;
  if (n >= 1e6)  return `${(n / 1e6).toFixed(1)} Million`;
  return n.toLocaleString();
}

export function scoreToColor(score, isBreached) {
  if (isBreached || score === "Breached" || score === "Weak") return "#ef4444";
  if (score === "Moderate") return "#eab308";
  if (score === "Strong")   return "#22c55e";
  return "#22c55e"; // Very Strong
}

export function scoreToVerdict(score, isBreached) {
  if (isBreached || score === "Breached") return "COMPROMISED";
  if (score === "Very Strong") return "FORTRESS";
  if (score === "Strong")      return "SECURE";
  if (score === "Moderate")    return "MODERATE";
  return "VULNERABLE";
}

export function localStrength(password) {
  if (!password) return { score: 0, checks: {}, label: "", color: "#ef4444", pct: 0, entropy: 0 };

  const checks = {
    length: password.length >= 8,
    upper:  /[A-Z]/.test(password),
    digit:  /[0-9]/.test(password),
    symbol: /[^a-zA-Z0-9]/.test(password),
  };
  const score = Object.values(checks).filter(Boolean).length;

  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (checks.upper)  poolSize += 26;
  if (checks.digit)  poolSize += 10;
  if (checks.symbol) poolSize += 32;
  if (poolSize === 0) poolSize = 26;

  const entropy = Math.round(password.length * Math.log2(poolSize) * 10) / 10;

  const labels = ["WEAK", "FAIR", "GOOD", "STRONG"];
  const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
  return {
    score,
    checks,
    label: score === 0 ? "WEAK" : labels[score - 1],
    color: score === 0 ? colors[0] : colors[score - 1],
    pct:   password.length === 0 ? 0 : Math.max(8, score * 25),
    entropy,
  };
}

/** Generate a cryptographically strong random password */
export function generateStrongPassword(length = 20) {
  const lower  = "abcdefghijklmnopqrstuvwxyz";
  const upper  = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  const syms   = "!@#$%^&*()_+-=[]{}|;:,.<>?";
  const all    = lower + upper + digits + syms;

  const randInt = (maxExclusive) => {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % maxExclusive;
  };

  // Ensure at least one of each type
  let pw = [
    lower[randInt(lower.length)],
    lower[randInt(lower.length)],
    upper[randInt(upper.length)],
    upper[randInt(upper.length)],
    digits[randInt(digits.length)],
    digits[randInt(digits.length)],
    syms[randInt(syms.length)],
    syms[randInt(syms.length)],
  ];

  for (let i = pw.length; i < length; i++) {
    pw.push(all[randInt(all.length)]);
  }

  // Fisher-Yates shuffle
  for (let i = pw.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [pw[i], pw[j]] = [pw[j], pw[i]];
  }
  return pw.join("");
}
