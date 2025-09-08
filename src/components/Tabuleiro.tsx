import React, { useState, useEffect } from 'react';
import Quadrado from './Quadrado';

type Square = {
  hasFlower: boolean;
  opened: boolean;
  nearFlowers: number;
};

const rows = 9;
const cols = 9;
const totalFlowers = 10; // quantidade de flores no tabuleiro

function criarTabuleiro(): Square[][] {
  const board: Square[][] = Array(rows)
    .fill(null)
    .map(() => Array(cols).fill({ hasFlower: false, opened: false, nearFlowers: 0 }));

  // Coloca flores aleatoriamente
  let flowersPlaced = 0;
  while (flowersPlaced < totalFlowers) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    if (!board[r][c].hasFlower) {
      board[r][c] = { ...board[r][c], hasFlower: true };
      flowersPlaced++;
    }
  }

  // Calcula número de flores próximas
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].hasFlower) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].hasFlower) {
            count++;
          }
        }
      }
      board[r][c] = { ...board[r][c], nearFlowers: count };
    }
  }

  return board;
}

export default function Tabuleiro() {
  const [board, setBoard] = useState<Square[][]>([]);

  useEffect(() => {
    setBoard(criarTabuleiro());
  }, []);

  const reiniciar = () => setBoard(criarTabuleiro());

  const abrirQuadrado = (row: number, col: number) => {
    const novoBoard = board.map(r => r.map(c => ({ ...c })));
    const quadrado = novoBoard[row][col];
    if (quadrado.opened) return;
    quadrado.opened = true;
    setBoard(novoBoard);
  };

  return (
    <div>
      <div className="grid grid-cols-9 gap-1 bg-green-200 p-1 rounded">
        {board.map((linha, r) =>
          linha.map((quadrado, c) => (
            <Quadrado
              key={`${r}-${c}`}
              data={quadrado}
              onClick={() => abrirQuadrado(r, c)}
            />
          ))
        )}
      </div>
      <button
        onClick={reiniciar}
        className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        🔄 Reiniciar
      </button>
    </div>
  );
}
