# QR Code Generator

A simple React app that turns any text or URL into a downloadable QR code, built with React + Vite and [qrcode.react](https://github.com/zpao/qrcode.react).

![Preview](public/preview.png)

## Features

- Enter any text or URL and generate a QR code instantly
- Renders the QR code to a `<canvas>` element
- Download the generated QR code as a PNG
- Clean, minimal UI with a single input and two buttons

## Getting started

Clone the repo and install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`) in your browser.

## How it works

Typing in the input updates local state (`text`) live, but the QR code itself only regenerates when the form is submitted:

```js
const generateQR = (e) => {
  e.preventDefault();
  if (text.trim() === "") return;
  setQrValue(text);
};
```

The `<QRCodeCanvas>` component from `qrcode.react` handles all the actual QR encoding and error-correction math, rendering the result to a canvas element. A `ref` on that canvas lets the download button grab the rendered image and save it:

```js
const downloadQR = () => {
  const canvas = canvasRef.current;
  const url = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = url;
  link.download = "qrcode.png";
  link.click();
};
```

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [qrcode.react](https://github.com/zpao/qrcode.react)

## Troubleshooting

If you hit an "Invalid hook call" or `useRef` error after installing dependencies, it's usually a stale Vite dependency cache. Clear it and restart:

```bash
rm -rf node_modules/.vite
npm run dev
```

(On Windows PowerShell: `rmdir /s /q node_modules\.vite`)
