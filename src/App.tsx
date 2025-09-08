// src/App.tsx
import React, { useState } from "react";
import { createBoard, Board } from "./game";

const ROWS = 9;
const COLS = 9;
const FLOWERS = 10; // quantidade de flores

export default function App() {
  const [board, setBoard] = useState<Board>(() => createBoard(ROWS, COLS, FLOWERS));
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const openSquare = (row: number, col: number) => {
    if (gameOver) return;

    const newBoard = board.map((r) => r.map((c) => ({ ...c })));
    const square = newBoard[row][col];

    if (square.isOpen || square.hasFlag) return;

    square.isOpen = true;

    if (square.hasFlower) {
      setGameOver(true);
      revealBoard(newBoard);
    } else if (square.nearFlowers === 0) {
      openAdjacent(newBoard, row, col);
    }

    setBoard(newBoard);
    checkWin(newBoard);
  };

  const openAdjacent = (board: Board, row: number, col: number) => {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = row + dr;
        const nc = col + dc;
        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
          const s = board[nr][nc];
          if (!s.isOpen && !s.hasFlower) {
            s.isOpen = true;
            if (s.nearFlowers === 0) openAdjacent(board, nr, nc);
          }
        }
      }
    }
  };

  const revealBoard = (board: Board) => {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        board[r][c].isOpen = true;
      }
    }
  };

  const checkWin = (board: Board) => {
    const won = board.every((row) =>
      row.every((sq) => sq.isOpen || sq.hasFlower)
    );
    if (won) setWin(true);
  };

  const toggleFlag = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver) return;

    const newBoard = board.map((r) => r.map((c) => ({ ...c })));
    const square = newBoard[row][col];

    if (square.isOpen) return;

    square.hasFlag = !square.hasFlag;
    setBoard(newBoard);
  };

  const resetGame = () => {
    setBoard(createBoard(ROWS, COLS, FLOWERS));
    setGameOver(false);
    setWin(false);
  };

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4 font-cherrySwash">
        🌸 Jardim Minado 🌸
      </h1>

      <div className="grid grid-cols-9 gap-1 mb-4">
        {board.map((row, rIdx) =>
          row.map((square, cIdx) => (
            <button
              key={`${rIdx}-${cIdx}`}
              onClick={() => openSquare(rIdx, cIdx)}
              onContextMenu={(e) => toggleFlag(e, rIdx, cIdx)}
              className={`w-10 h-10 flex items-center justify-center border border-green-400 rounded
                ${square.isOpen ? "bg-green-200" : "bg-green-400"}
                text-black font-bold`}
            >
              {square.isOpen
                ? square.hasFlower
                  ? "🌺"
                  : square.nearFlowers || ""
                : square.hasFlag
                ? "🚩"
                : ""}
            </button>
          ))
        )}
      </div>

      {gameOver && (
        <p className="text-red-600 font-bold mb-2">💥 Você clicou em uma flor!</p>
      )}
      {win && !gameOver && (
        <p className="text-green-600 font-bold mb-2">🎉 Parabéns, você venceu!</p>
      )}

      <button
        onClick={resetGame}
        className="px-6 py-2 bg-green-500 text-white rounded font-bold hover:bg-green-600"
      >
        Reiniciar
      </button>
    </div>
  );
}
