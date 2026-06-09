import React from "react";

function ResponseCard({ version, text }) {
  return (
    <div
      style={{
        flex: 1,
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "10px",
        background: "#f9f9f9",
      }}
    >
      <h3>{version}</h3>
      <p>{text}</p>
    </div>
  );
}

export default ResponseCard;