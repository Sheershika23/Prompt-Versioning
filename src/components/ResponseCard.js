import React from "react";
import ResponseCard from "./ResponseCard";

function ResponseGrid({ outputs }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
      {outputs.map((out, i) => (
        <ResponseCard key={i} version={`v${i + 1}`} text={out} />
      ))}
    </div>
  );
}

export default ResponseGrid;