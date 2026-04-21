import { useState, useEffect, useMemo } from "react";
import { makeHugeArray } from "../../utils/helpers";
import FixedItemRow from "./FixedItemRow";

export default function FixedHeavyComponent() {

  const items = useMemo(() => makeHugeArray(), []);

  const [input, setInput] = useState("");
  const [renderCount, setRenderCount] = useState(0);

  const processedItems = useMemo(
    () =>
      items.map((row) => ({
        ...row,
        computed: row.text.split("").reverse().join("").substring(0, 40),
      })),
    [items]
  );

  const derivedValue = useMemo(
    () => items.map(() => Math.random()).join("-"),
    [items]
  );

  useEffect(() => {
    setRenderCount((c) => c + 1);
  });

  useEffect(() => {
    if (!input) return;
    const timer = setTimeout(() => {
  
    }, 300);
    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div style={{ border: "2px solid #27ae60", borderRadius: 12, padding: 16, background: "#f0fdf4" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ color: "#27ae60", margin: 0 }}>✅ Fixed HeavyComponent</h3>
        <span style={{
          background: "#27ae60", color: "#fff", padding: "2px 10px",
          borderRadius: 12, fontSize: 12, fontWeight: 700,
        }}>
          Renders: {renderCount}
        </span>
      </div>

      <p style={{ color: "#888", fontSize: 13, margin: "8px 0" }}>
        useMemo for items • precomputed strings • debounced validation • React.memo rows • stable key
      </p>

      {/**/}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type here (instant!)..."
        style={{
          width: "100%", padding: "8px 12px", border: "1px solid #27ae60",
          borderRadius: 8, fontSize: 14, marginBottom: 8, outline: "none",
        }}
      />

      <div style={{
        height: 200, overflowY: "scroll", border: "1px solid #ddd",
        borderRadius: 8, background: "#fff",
      }}>
        {/* */}
        {processedItems.map((row) => (
          <FixedItemRow key={row.id} row={row} computed={row.computed} />
        ))}
      </div>

      <p style={{ fontSize: 11, color: "#aaa", marginTop: 8 }}>
        Derived (stable): <strong>{derivedValue.slice(0, 80)}...</strong>
      </p>
    </div>
  );
}