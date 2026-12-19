import { useState, useEffect } from "react";

/**
 * useTheme — persists dark/light preference to localStorage.
 * Defaults to dark mode (cyber aesthetic).
 */
export function useTheme() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return true; // default: dark
  });

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    // Tailwind dark mode via class on <html>
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleDark = () => setDark((d) => !d);

  return { dark, toggleDark };
}
