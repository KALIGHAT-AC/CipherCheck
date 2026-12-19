import { useState, useCallback } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "";
const API_URL = `${API_BASE_URL}/api/analyze-password`;

/**
 * usePasswordAnalysis
 * Manages the full lifecycle of a password analysis request:
 *   idle → loading → success | error
 */
export function usePasswordAnalysis() {
  const [status, setStatus]   = useState("idle");   // idle | loading | success | error
  const [result, setResult]   = useState(null);
  const [error,  setError]    = useState(null);

  const analyze = useCallback(async (password) => {
    if (!password?.trim()) return;

    setStatus("loading");
    setResult(null);
    setError(null);

    try {
      const { data } = await axios.post(API_URL, { password });
      setResult(data);
      setStatus("success");
    } catch (err) {
      const message =
        err?.response?.data?.detail ||
        err?.message ||
        "Analysis failed. Make sure the backend server is running on port 8000.";
      setError(message);
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
    setError(null);
  }, []);

  return { analyze, reset, status, result, error };
}
