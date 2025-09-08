// src/game.ts
export interface Square {
  hasFlower: boolean;
  isOpen: boolean;
  nearFlowers: number;
  hasFlag: boolean; // ← adiciona essa linha
}

export type Board = Square[][];

export function createBoard(rows: number, cols: number, flowers: number): Board {
  // cria matriz vazia
  const board: Board = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      hasFlower: false,
      isOpen: false,
      nearFlowers: 0,
      hasFlag: false, // ← inicializa como false
    }))
  );

  // sorteia flores
  let placed = 0;
  while (placed < flowers) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    if (!board[r][c].hasFlower) {
      board[r][c].hasFlower = true;
      placed++;
    }
  }

  // calcula nearFlowers
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!board[r][c].hasFlower) {
        board[r][c].nearFlowers = countAdjacentFlowers(board, r, c);
      }
    }
  }

  return board;
}

function countAdjacentFlowers(board: Board, row: number, col: number) {
  const drc = [-1, 0, 1];
  let count = 0;
  for (let dr of drc) {
    for (let dc of drc) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length) {
        if (board[nr][nc].hasFlower) count++;
      }
    }
  }
  return count;
}
