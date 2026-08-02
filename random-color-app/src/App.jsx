import { useState } from "react";
import "./App.css";

function getRandomHexColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return "#" + hex.padStart(6, "0");
}

export default function App() {
  const [color, setColor] = useState(getRandomHexColor());
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  const generateColor = () => {
    const newColor = getRandomHexColor();
    setHistory((prev) => [color, ...prev].slice(0, 5));
    setColor(newColor);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="App" style={{ backgroundColor: color }}>
      <div className="card">
        <p className="label">Current color</p>
        <h1 className="hex">{color.toUpperCase()}</h1>

        <div className="buttons">
          <button className="btn-primary" onClick={generateColor}>
            Generate color
          </button>
          <button className="btn-secondary" onClick={copyToClipboard}>
            {copied ? "Copied!" : "Copy hex"}
          </button>
        </div>

        {history.length > 0 && (
          <div className="history">
            <p className="history-label">Recent colors</p>
            <div className="swatches">
              {history.map((c, i) => (
                <div
                  key={i}
                  title={c}
                  className="swatch"
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}