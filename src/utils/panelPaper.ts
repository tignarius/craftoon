// Ruled paper for panels that hold handwritten notes, such as the Storyboard notes column.
export const PAPER_LINE_SPACING = 56;
export const PAPER_LINE_COLOR = '#B6C2D1';
export const PAPER_LINE_WIDTH = 1;

// Vertical positions of the ruled lines. The first and last lines sit on the top and bottom
// edges (so they meet the neighbouring frame box), and the gap is stretched slightly so a whole
// number of lines of roughly `spacing` fits between them.
// The paper outline is inset 2pt on every side, so the inset keeps the stroke inside the clip.
export const PAPER_EDGE_INSET = 2.5;
export function paperLineYs(height: number, spacing = PAPER_LINE_SPACING): number[] {
  if (!Number.isFinite(height) || spacing <= 0 || height <= spacing) { return []; }
  const span = height - 2 * PAPER_EDGE_INSET;
  const gaps = Math.max(1, Math.round(span / spacing));
  return Array.from({ length: gaps + 1 }, (_, i) => PAPER_EDGE_INSET + (span * i) / gaps);
}
