import { useState, useEffect } from "react";
import { makeHugeArray, blockCPU } from "../../utils/helpers";

export default function BuggyHeavyComponent() {
  const items = makeHugeArray();

  const [input, setInput] = useState("");
  const [renderCount, setRenderCount] = useState(0);

  const derivedValue = items.map(() => Math.random()).join("-");

  useEffect(() => {
    setRenderCount((c) => c + 1);
  });

  useEffect(() => {
    blockCPU(15);
  }, [items]);

  return (
    <div style={{ border: "2px solid #e74c3c", borderRadius: 12, padding: 16, background: "#fdf0ef" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ color: "#e74c3c", margin: 0 }}> Buggy HeavyComponent</h3>
        <span style={{
          background: "#e74c3c", color: "#fff", padding: "2px 10px",
          borderRadius: 12, fontSize: 12, fontWeight: 700,
        }}>
          Renders: {renderCount}
        </span>
      </div>

      <p style={{ color: "#888", fontSize: 13, margin: "8px 0" }}>
        makeHugeArray() every render • random derivedValue • blockCPU in useEffect • string reversal in loop
      </p>

      {/* */}
      <input
        value={input}
        onChange={(e) => {
          blockCPU(8);
          setInput(e.target.value);
        }}
        placeholder="Type here (will lag!)..."
        style={{
          width: "100%", padding: "8px 12px", border: "1px solid #e74c3c",
          borderRadius: 8, fontSize: 14, marginBottom: 8, outline: "none",
        }}
      />

      <div style={{
        height: 200, overflowY: "scroll", border: "1px solid #ddd",
        borderRadius: 8, background: "#fff",
      }}>
        {items.map((row, i) => {
    
          const computed = row.text.split("").reverse().join("");
          return (
            <div
              key={i} 
              style={{
                padding: "6px 10px", borderBottom: "1px solid #f0f0f0",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                fontSize: 13,
              }}
            >
              <div>
                <strong style={{ color: "#e74c3c" }}>{row.id}</strong>
                <span style={{ color: "#888", marginLeft: 8 }}>{computed.substring(0, 40)}</span>
              </div>
              {/* */}
              <button
                onClick={() => {
                  blockCPU(20);
                  alert("Blocked UI thread!");
                }}
                style={{
                  padding: "3px 10px", border: "1px solid #e74c3c", borderRadius: 6,
                  background: "#fff", color: "#e74c3c", cursor: "pointer", fontSize: 11,
                }}
              >
                Slow Btn
              </button>
            </div>
          );
        })}
      </div>

      <p style={{ fontSize: 11, color: "#aaa", marginTop: 8 }}>
        Derived (changes every render): <strong>{derivedValue.slice(0, 80)}...</strong>
      </p>
    </div>
  );
}