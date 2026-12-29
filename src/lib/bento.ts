/** Where a picture sits in the phone gallery's grid of six columns, and how wide it is on screen. */
export interface BentoCell {
  /** CSS grid-area: row start / column start / rows / columns. */
  area: string;
  vw: number;
}

const s = (row: number, col: number, rows: number, cols: number, vw: number) => ({ row, col, rows, cols, vw });

/** Every cell has about the shape of a photo (3:2), so little is cut off. */
const BLOCKS = [
  { rows: 4, cells: [s(0, 1, 4, 4, 62), s(0, 5, 2, 2, 31), s(2, 5, 2, 2, 31)] },
  { rows: 3, cells: [s(0, 1, 3, 3, 46), s(0, 4, 3, 3, 46)] },
  { rows: 4, cells: [s(0, 1, 2, 2, 31), s(2, 1, 2, 2, 31), s(0, 3, 4, 4, 62)] },
  { rows: 6, cells: [s(0, 1, 6, 6, 92)] },
];

/** Fills the blocks in turn, skipping any too large for what is left, so the grid never ends with a hole. */
export function bento(count: number): BentoCell[] {
  const cells: BentoCell[] = [];
  let row = 1;
  for (let i = 0; cells.length < count; i++) {
    const block = BLOCKS[i % BLOCKS.length];
    if (block.cells.length > count - cells.length) continue;
    block.cells.forEach((c) => cells.push({ area: `${row + c.row} / ${c.col} / span ${c.rows} / span ${c.cols}`, vw: c.vw }));
    row += block.rows;
  }
  return cells;
}
