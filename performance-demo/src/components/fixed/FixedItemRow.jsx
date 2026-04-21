import React from "react";

const FixedItemRow = React.memo(function FixedItemRow({ row, computed }) {
  return (
    <div
      style={{
        padding: "6px 10px", borderBottom: "1px solid #f0f0f0",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: 13,
      }}
    >
      <div>
        <strong style={{ color: "#27ae60" }}>{row.id}</strong>
        <span style={{ color: "#888", marginLeft: 8 }}>{computed}</span>
      </div>
      <button
        onClick={() => alert(`Row ${row.id} clicked — no blocking!`)}
        style={{
          padding: "3px 10px", border: "1px solid #27ae60", borderRadius: 6,
          background: "#fff", color: "#27ae60", cursor: "pointer", fontSize: 11,
        }}
      >
        Fast Btn
      </button>
    </div>
  );
});

export default FixedItemRow;