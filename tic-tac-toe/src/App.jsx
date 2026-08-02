import { useState } from "react";
import Board from "./components/Board";
import { calculateWinner } from "./utils/calculateWinner";
import "./App.css";

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winningLine = result?.line;
  const isDraw = !winner && squares.every((sq) => sq !== null);

  const handleClick = (i) => {
    if (squares[i] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } 
  else if (isDraw) {
    status = "It's a draw!";
  } 
  else {
    status = `Next turn: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="App">
      <div className="card">
        <h1>Tic Tac Toe</h1>
        <p className="status">{status}</p>

        <Board
          squares={squares}
          onSquareClick={handleClick}
          winningLine={winningLine}
        />

        <button className="btn-primary" onClick={resetGame}>
          Reset game
        </button>
      </div>
    </div>
  );
}