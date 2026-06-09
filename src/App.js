import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [v1, setV1] = useState("");
  const [v2, setV2] = useState("");
  const [v3, setV3] = useState("");
  const [results, setResults] = useState([]);

  const handleCompare = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/compare", {
        input: input,
        prompts: [v1, v2, v3],
      });


      setResults(res.data.outputs || []);
    } catch (err) {
      console.error(err);
    }


  };

  return (<div className="container"> <h1>Prompt Versioning Task</h1>


    <textarea
      placeholder="Enter input"
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />

    <div className="prompts">
      <textarea
        placeholder="Prompt v1"
        value={v1}
        onChange={(e) => setV1(e.target.value)}
      />
      <textarea
        placeholder="Prompt v2"
        value={v2}
        onChange={(e) => setV2(e.target.value)}
      />
      <textarea
        placeholder="Prompt v3"
        value={v3}
        onChange={(e) => setV3(e.target.value)}
      />
    </div>

    <button onClick={handleCompare}>Compare</button>

    <div className="results">
      {results.map((output, index) => (
        <div className="card" key={index}>
          <h2>Version {index + 1}</h2>
          <p>{output}</p>
        </div>
      ))}
    </div>
  </div>

  );
}

export default App;
