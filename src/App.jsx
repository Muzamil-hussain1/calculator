import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys = "0123456789+-*/.";
      if (allowedKeys.includes(e.key)) {
        setInput((prev) => prev + e.key);
      } else if (e.key === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
      } else if (e.key === "Enter") {
        try {
          setInput(eval(input).toString());
        } catch {
          alert("Invalid Expression");
        }
      } else if (e.key === "Escape") {
        setInput("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input]);

  return (
    <div className="calculator">

      <h2 className="yu">simple calculator</h2>

      <input
        type="text"
        value={input}
        readOnly
        className="calculator-display"
        placeholder="0"
      />

      <div className="calculator-buttons">
        <button onClick={() => setInput(input + "7")}>7</button>
        <button onClick={() => setInput(input + "8")}>8</button>
        <button onClick={() => setInput(input + "9")}>9</button>
        <button onClick={() => setInput(input + "/")}>÷</button>

        <button onClick={() => setInput(input + "4")}>4</button>
        <button onClick={() => setInput(input + "5")}>5</button>
        <button onClick={() => setInput(input + "6")}>6</button>
        <button onClick={() => setInput(input + "*")}>×</button>

        <button onClick={() => setInput(input + "1")}>1</button>
        <button onClick={() => setInput(input + "2")}>2</button>
        <button onClick={() => setInput(input + "3")}>3</button>
        <button onClick={() => setInput(input + "-")}>-</button>

        <button onClick={() => setInput(input + "0")}>0</button>
        <button onClick={() => setInput(input + ".")}>.</button>
        <button onClick={() => setInput(input + "+")}>+</button>
        <button onClick={() => setInput(input.slice(0, -1))}>⌫</button>

        <button
          className="equal-button"
          onClick={() => setInput(eval(input).toString())}
        >
          =
        </button>

        <button onClick={() => setInput("")} style={{ backgroundColor: "red" }}>
          C
        </button>
      </div>

      {/* Footer text – layout change nahi karega */}
      <p
        style={{
          fontSize: "11px",
          opacity: 0.6,
          marginTop: "6px",
          color:"black",
          fontSize:"larger",
          fontWeight:"bolder",
        }}
      >
        Made by Muzamil Hussain
      </p>

    </div>
  );
}

export default App