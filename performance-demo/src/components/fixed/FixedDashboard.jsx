import { useState, useEffect, useMemo, useCallback } from "react";

export default function FixedDashboard() {
  const [inputValue, setInputValue] = useState("");
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  const heavyData = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 5000000; i++) {
      result += Math.random();
    }
    return result;
  }, []);


  const config = useMemo(() => ({ theme: "dark", value: heavyData }), [heavyData]);


  const onUpdate = useCallback(() => console.log("Chart updated"), []);

  useEffect(() => {
    setRenderCount((c) => c + 1);
  });

  return (
    <div style={{ border: "2px solid #27ae60", borderRadius: 12, padding: 16, background: "#f0fdf4" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ color: "#27ae60", margin: 0 }}>✅ Fixed Dashboard</h3>
        <span style={{
          background: "#27ae60", color: "#fff", padding: "2px 10px",
          borderRadius: 12, fontSize: 12, fontWeight: 700,
        }}>
          Renders: {renderCount}
        </span>
      </div>

      <div style={{ margin: "12px 0" }}>
        {/* */}
        <img
          src="https://placehold.co/600x200/27ae60/white?text=Hero+Image+(With+Dimensions)"
          alt="Hero"
          width={600}
          height={200}
          style={{ width: "100%", height: "auto", borderRadius: 8 }}
        />
      </div>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type here (no recalculation!)..."
        style={{
          width: "100%", padding: "8px 12px", border: "1px solid #27ae60",
          borderRadius: 8, fontSize: 14, marginBottom: 8, outline: "none",
        }}
      />

      {/* */}
      <button
        onClick={() => setCount((prev) => prev + 1)}
        style={{
          padding: "8px 20px", border: "none", borderRadius: 8,
          background: "#27ae60", color: "#fff", cursor: "pointer",
          fontWeight: 600, marginBottom: 8,
        }}
      >
        Re-render (Count: {count})
      </button>

      <div style={{
        padding: 12, background: "#fff", borderRadius: 8,
        border: "1px solid #ddd", fontSize: 13,
      }}>
        <strong>HeavyAnalyticsChart</strong> receives:
        <br />
        config:{" "}
        <code style={{ color: "#27ae60" }}>
          {`{ theme: 'dark', value: ${heavyData.toFixed(2)} }`}
        </code>{" "}
        ← memoized, stable ref
        <br />
        onUpdate:{" "}
        <code style={{ color: "#27ae60" }}>useCallback(fn, [])</code>{" "}
        ← stable ref
      </div>
    </div>
  );
}