import { useState, useEffect } from "react";

export default function BuggyDashboard() {
  const [inputValue, setInputValue] = useState("");
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  const expensiveCalculation = () => {
    let result = 0;
    for (let i = 0; i < 5000000; i++) {
      result += Math.random();
    }
    return result;
  };

  const heavyData = expensiveCalculation();

  useEffect(() => {
    setRenderCount((c) => c + 1);
  });

  return (
    <div style={{ border: "2px solid #e74c3c", borderRadius: 12, padding: 16, background: "#fdf0ef" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ color: "#e74c3c", margin: 0 }}> Buggy Dashboard</h3>
        <span style={{
          background: "#e74c3c", color: "#fff", padding: "2px 10px",
          borderRadius: 12, fontSize: 12, fontWeight: 700,
        }}>
          Renders: {renderCount}
        </span>
      </div>

      <div style={{ margin: "12px 0" }}>
        {/* */}
        <img
          src="https://placehold.co/600x200/e74c3c/white?text=Hero+Image+(No+Dimensions)"
          alt="Hero"
          style={{ width: "100%", borderRadius: 8 }}
        />
      </div>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type here (recalculates 5M iterations per keystroke)..."
        style={{
          width: "100%", padding: "8px 12px", border: "1px solid #e74c3c",
          borderRadius: 8, fontSize: 14, marginBottom: 8, outline: "none",
        }}
      />

      {/* */}
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "8px 20px", border: "none", borderRadius: 8,
          background: "#e74c3c", color: "#fff", cursor: "pointer",
          fontWeight: 600, marginBottom: 8,
        }}
      >
        Re-render (Count: {count})
      </button>

      {/* */}
      <div style={{
        padding: 12, background: "#fff", borderRadius: 8,
        border: "1px solid #ddd", fontSize: 13,
      }}>
        <strong>HeavyAnalyticsChart</strong> receives:
        <br />
        config:{" "}
        <code style={{ color: "#e74c3c" }}>
          {`{ theme: 'dark', value: ${heavyData.toFixed(2)} }`}
        </code>{" "}
         new object every render
        <br />
        onUpdate:{" "}
        <code style={{ color: "#e74c3c" }}>{"() => console.log()"}</code>{" "}
         new function every render
      </div>
    </div>
  );
}