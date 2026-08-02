import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [qrValue, setQrValue] = useState("");
  const canvasRef = useRef(null);

  const generateQR = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    setQrValue(text);
  };

  const downloadQR = () => {
    const canvas = canvasRef.current;
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.png";
    link.click();
  };

  return (
    <div className="App">
      <div className="card">

        <form onSubmit={generateQR} className="qr-form">
          <input
            type="text"
            placeholder="Enter URL or text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="qr-input"
          />
          <button type="submit" className="btn-primary">
            Generate
          </button>
        </form>

        {qrValue && (
          <div className="qr-result">
            <QRCodeCanvas ref={canvasRef} value={qrValue} size={200} marginSize={2} />
            <button className="btn-secondary" onClick={downloadQR}>
              Download PNG
            </button>
          </div>
        )}
      </div>
    </div>
  );
}