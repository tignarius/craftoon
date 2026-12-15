// Ruled paper for panels that hold handwritten notes, such as the Storyboard notes column.
export const PAPER_LINE_SPACING = 56;
export const PAPER_LINE_COLOR = '#B6C2D1';
export const PAPER_LINE_WIDTH = 1;

// Vertical positions of the ruled lines. The first line sits one spacing below
// the top edge and none is drawn on the bottom edge, which the border covers.
export function paperLineYs(height: number, spacing = PAPER_LINE_SPACING): number[] {
  if (!Number.isFinite(height) || height <= spacing || spacing <= 0) { return []; }
  const lines: number[] = [];
  for (let y = spacing; y < height - 1; y += spacing) { lines.push(y); }
  return lines;
}
