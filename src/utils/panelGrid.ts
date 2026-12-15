import type { ComicPanel } from '../types/comic';
import { PANEL_GAP, PANEL_PADDING } from './panelMetrics';

export const GRID_LIMIT = 4;
export const GRID_CELL_SIZE = 38;

export function gridSelectionAt(x: number, y: number) {
  const extent = GRID_LIMIT * GRID_CELL_SIZE;
  if (x < 0 || y < 0 || x >= extent || y >= extent) { return null; }
  return { columns: Math.floor(x / GRID_CELL_SIZE) + 1, rows: Math.floor(y / GRID_CELL_SIZE) + 1 };
}

export function createPanelGrid(columns: number, rows: number,
  bounds: { width: number; height: number }, idPrefix: string): ComicPanel[] {
  if (![columns, rows].every(value => Number.isInteger(value) && value >= 1 && value <= GRID_LIMIT)) {
    return [];
  }
  const padding = PANEL_PADDING;
  const gap = PANEL_GAP;
  const width = (bounds.width - 2 * padding - gap * (columns - 1)) / columns;
  const height = (bounds.height - 2 * padding - gap * (rows - 1)) / rows;
  if (width <= 0 || height <= 0) { return []; }
  return Array.from({ length: rows * columns }, (_, index) => ({
    id: `${idPrefix}-${index}`,
    layoutSource: 'template' as const,
    x: padding + (index % columns) * (width + gap),
    y: padding + Math.floor(index / columns) * (height + gap),
    width, height,
  }));
}

// The Storyboard entry sits in a bar directly below the toolbar picker's grid.
export const STORYBOARD_BAR_TOP = GRID_LIMIT * GRID_CELL_SIZE + 6;
export const STORYBOARD_BAR_HEIGHT = 36;

export type TemplateSelection =
  | { kind: 'grid'; columns: number; rows: number }
  | { kind: 'storyboard' }
  | null;

export function templateSelectionAt(x: number, y: number): TemplateSelection {
  const grid = gridSelectionAt(x, y);
  if (grid) { return { kind: 'grid', ...grid }; }
  const extent = GRID_LIMIT * GRID_CELL_SIZE;
  if (x >= 0 && x < extent && y >= STORYBOARD_BAR_TOP && y < STORYBOARD_BAR_TOP + STORYBOARD_BAR_HEIGHT) {
    return { kind: 'storyboard' };
  }
  return null;
}

// Rows of a drawing frame (left) beside a ruled notes panel (right): four rows on a
// portrait page, three on a landscape page. A portrait frame is 16:9; a landscape page
// is split 50/50. The notes panel has no outline, only its ruled lines.
export function createStoryboardLayout(bounds: { width: number; height: number }, idPrefix: string): ComicPanel[] {
  const rows = bounds.height >= bounds.width ? 4 : 3;
  const padding = PANEL_PADDING;
  const gap = PANEL_GAP;
  const usableWidth = bounds.width - 2 * padding;
  const rowHeight = (bounds.height - 2 * padding - gap * (rows - 1)) / rows;
  if (usableWidth <= gap || rowHeight <= 0) { return []; }
  const landscape = bounds.width > bounds.height;
  const frameWidth = landscape ? (usableWidth - gap) / 2 : Math.min(rowHeight * 16 / 9, (usableWidth - gap) * 0.62);
  const notesWidth = usableWidth - gap - frameWidth;
  if (frameWidth <= 0 || notesWidth <= 0) { return []; }
  return Array.from({ length: rows }, (_, row) => {
    const y = padding + row * (rowHeight + gap);
    return [
      { id: `${idPrefix}-frame-${row}`, layoutSource: 'template' as const, x: padding, y, width: frameWidth, height: rowHeight },
      { id: `${idPrefix}-notes-${row}`, layoutSource: 'template' as const, paper: 'lined' as const, borderStyle: 'none' as const,
        x: padding + frameWidth + gap, y, width: notesWidth, height: rowHeight },
    ];
  }).flat();
}
