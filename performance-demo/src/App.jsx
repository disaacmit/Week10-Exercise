import { useState } from "react";
import BuggyHeavyComponent from "./components/buggy/BuggyHeavyComponent";
import BuggyDashboard from "./components/buggy/BuggyDashboard";
import FixedHeavyComponent from "./components/fixed/FixedHeavyComponent";
import FixedDashboard from "./components/fixed/FixedDashboard";

export default function App() {
  const [tab, setTab] = useState("heavy");

  const tabs = [
    { id: "heavy", label: "HeavyComponent" },
    { id: "dashboard", label: "Dashboard" },
  ];

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      maxWidth: 800,
      margin: "0 auto",
      padding: 20,
    }}>
      <h1 style={{ textAlign: "center", fontSize: 22, marginBottom: 4 }}>
        Performance Bug Demo
      </h1>
      <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginBottom: 20 }}>
        Welcom to Buggy vs Fixed. Type in the inputs and watch the render counts
      </p>

      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: "8px 20px",
              border: "1px solid #ddd",
              borderRadius: 8,
              background: tab === t.id ? "#333" : "#fff",
              color: tab === t.id ? "#fff" : "#333",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "heavy" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <BuggyHeavyComponent />
          <FixedHeavyComponent />
        </div>
      )}

      {tab === "dashboard" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <BuggyDashboard />
          <FixedDashboard />
        </div>
      )}

      <div style={{
        marginTop: 24, padding: 16, background: "#f8f7f4",
        borderRadius: 10, fontSize: 13, color: "#666",
      }}>
        <strong>What to test:</strong>
        <br />1. Type rapidly in both inputs — buggy lags, fixed is instant
        <br />2. Watch render counts buggy has more unnecessary re-renders
        <br />3. Click "Re-render" on Dashboard buggy recalculates 5M iterations, fixed uses cache
        <br />4. Notice derived value in HeavyComponent. buggy changes every render, fixed stays stable
      </div>
    </div>
  );
}

