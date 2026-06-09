import React from "react";

function PromptEditor({ prompts, setPrompts }) {
  const updatePrompt = (index, value) => {
    const newPrompts = [...prompts];
    newPrompts[index] = value;
    setPrompts(newPrompts);
  };

  return (
    <div>
      {prompts.map((p, i) => (
        <textarea
          key={i}
          placeholder={`Prompt v${i + 1}`}
          value={p}
          onChange={(e) => updatePrompt(i, e.target.value)}
          style={{ width: "100%", height: "60px", marginTop: "10px" }}
        />
      ))}
    </div>
  );
}

export default PromptEditor;