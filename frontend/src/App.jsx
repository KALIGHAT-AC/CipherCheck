import { Routes, Route } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import MatrixRain from "./components/MatrixRain";
import LandingPage from "./pages/LandingPage";
import AnalyzerPage from "./pages/AnalyzerPage";

export default function App() {
  const { dark, toggleDark } = useTheme();

  return (
    <div className={dark ? "" : "light"} style={{ minHeight: "100vh", background: dark ? "#0a0a0a" : "#f5f5f0", color: dark ? "#fff" : "#0a0a0a" }}>
      <MatrixRain dark={dark} />
      <Routes>
        <Route path="/" element={<LandingPage dark={dark} toggleDark={toggleDark} />} />
        <Route path="/analyze" element={<AnalyzerPage dark={dark} toggleDark={toggleDark} />} />
      </Routes>
    </div>
  );
}
