# Tic Tac Toe

A classic 3×3 Tic Tac Toe game built with React + Vite.

![Preview](public/preview.png)

## Features

- Two-player, same-device gameplay (X and O alternate turns)
- Automatic win detection across all 8 winning lines
- Highlights the winning line when the game ends
- Draw detection when the board fills with no winner
- Reset button to start a new game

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

The board is a single array of 9 values (`null`, `"X"`, or `"O"`). On each click, `App.jsx` fills the clicked index and flips whose turn it is:

```js
const handleClick = (i) => {
  if (squares[i] || winner) return;
  const nextSquares = squares.slice();
  nextSquares[i] = xIsNext ? "X" : "O";
  setSquares(nextSquares);
  setXIsNext(!xIsNext);
};
```

Rather than tracking a separate "winner" state, the winner is recalculated fresh on every render from the current `squares` array:

```js
const result = calculateWinner(squares);
```

`calculateWinner` checks the board against all 8 possible winning lines (3 rows, 3 columns, 2 diagonals) and returns the winning symbol plus which 3 squares formed the line, so the UI can highlight them.

## Component breakdown

- **`Square`** — fully presentational. Takes a `value`, an `onClick` handler, and an `isWinning` flag. Knows nothing about game rules.
- **`Board`** — maps the `squares` array into 9 `Square` components. Also presentational — no game logic lives here.
- **`App`** — the only "smart" component. Owns all state and derives status text (`Next turn: X`, `Winner: O`, `It's a draw!`) from it.

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## Possible extensions

- Move history / "time travel" (step back through previous board states)
- Score tracking across multiple rounds
- Simple AI opponent for single-player mode
