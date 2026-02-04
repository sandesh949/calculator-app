import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "C", "⌫", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
      return;
    }

    if (value === "⌫") {
      setInput(input.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const evalResult = Function("return " + input)();
        setResult(evalResult);
      } catch {
        setResult("Error");
      }
      return;
    }

    setInput(input + value);
  };

  // Keyboard Support
  useEffect(() => {
    const handleKey = (e) => {
      if (
        "0123456789+-*/.%".includes(e.key)
      ) setInput((prev) => prev + e.key);

      if (e.key === "Enter") handleClick("=");
      if (e.key === "Backspace") handleClick("⌫");
      if (e.key === "Escape") handleClick("C");
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [input]);

  return (
    <div className="app">
      <div className="calculator">
        <div className="display">
          <div className="input">{input || "0"}</div>
          <div className="result">{result}</div>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={
                btn === "=" ? "equals" :
                btn === "C" ? "clear" :
                btn === "⌫" ? "delete" :
                "btn"
              }
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
