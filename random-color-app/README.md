# Random Color Generator

A simple and interactive React application that generates random hexadecimal colors, updates the page background in real time, and keeps a history of your recent color selections.

Built with **React** and **Vite**.

![Preview](public/preview.png)

---

## Features

- Generate a random hex color with a single click
- Smooth background color transitions
- Copy the current hex code to your clipboard
- View the last 5 generated colors
- Click any previous color to restore it instantly

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd random-color-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the URL shown in your terminal (typically **http://localhost:5173**) to view the app in your browser.

---

## How It Works

The application generates a random hexadecimal color using the following function:

```javascript
function getRandomHexColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return "#" + hex.padStart(6, "0");
}
```

### Behind the scenes

- A random integer between `0` and `0xFFFFFF` is generated.
- The number is converted into a hexadecimal string.
- `padStart(6, "0")` ensures the color code always contains six digits.
- React's `useState` hooks manage:
  - The current background color
  - The recent color history
  - The copy-to-clipboard status

---

## Future Improvements

- Generate colors in RGB and HSL formats
- Add light/dark theme support
- Export color palettes
- Save favorite colors using local storage
- Display color names using an external API
