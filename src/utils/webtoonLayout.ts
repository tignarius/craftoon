import { ComicPage } from '../types/comic';
import { PANEL_GAP } from './panelMetrics';

// Long-strip ("webtoon") export: pages are cropped to their artwork and stacked. Only the joins
// between pages change; inside a page the panels keep their own spacing. Every join uses the same
// gap: the average gap between vertically neighbouring panel rows found inside the pages.
export interface WebtoonSlice {
  pageIndex: number;
  cropTop: number;    // Page coordinates of the first row of artwork that is kept.
  cropBottom: number; // Page coordinates just below the last row of artwork.
  scale: number;      // Page units to strip units (a comic keeps one page orientation, so pages normally share a width; any that differ are scaled to the widest).
  y: number;          // Top of the slice in the strip, in strip units.
}

export interface WebtoonLayout {
  width: number;  // Strip width, in strip units.
  height: number;
  gap: number;
  margin: number; // Blank space above the first page.
  bottomMargin: number; // Blank space below the last page; just enough for the share label.
  slices: WebtoonSlice[];
}

type Box = { top: number; bottom: number };

// Mirrors the native page-size rule so slice scales match the rendered page images.
export function pageDimensions(page: ComicPage): { width: number; height: number } {
  const items = [...page.panels, ...page.bubbles];
  const landscape = page.orientation === 'landscape';
  return {
    width: Math.max(page.canvasSize?.width ?? (landscape ? 1200 : 900), ...items.map(i => i.x + i.width + 12), 1),
    height: Math.max(page.canvasSize?.height ?? (landscape ? 900 : 1200), ...items.map(i => i.y + i.height + 12), 1),
  };
}

// Vertical extent of everything visible on a page, or null when the page is empty.
export function contentBounds(page: ComicPage): Box | null {
  const boxes: Box[] = [];
  page.panels.forEach(p => boxes.push({ top: p.y, bottom: p.y + p.height }));
  page.bubbles.forEach(b => {
    boxes.push({ top: b.y, bottom: b.y + b.height });
    if (b.tailY !== undefined) { boxes.push({ top: b.tailY, bottom: b.tailY }); }
  });
  (page.stickers ?? []).forEach(s => {
    const height = s.height ?? (s.fontSize ?? 32) * 1.5;
    boxes.push({ top: s.y, bottom: s.y + height });
  });
  const valid = boxes.filter(b => Number.isFinite(b.top) && Number.isFinite(b.bottom));
  if (!valid.length) { return null; }
  return { top: Math.min(...valid.map(b => b.top)), bottom: Math.max(...valid.map(b => b.bottom)) };
}

// Gaps between panel rows on one page. Panels whose vertical spans overlap share a row.
export function rowGaps(page: ComicPage): number[] {
  const panels = [...page.panels].filter(p => p.height > 0).sort((a, b) => a.y - b.y);
  const gaps: number[] = [];
  let rowBottom: number | null = null;
  panels.forEach(p => {
    if (rowBottom === null) { rowBottom = p.y + p.height; return; }
    if (p.y < rowBottom) { rowBottom = Math.max(rowBottom, p.y + p.height); return; }
    gaps.push(p.y - rowBottom);
    rowBottom = p.y + p.height;
  });
  return gaps;
}

const EDGE_MARGIN_RATIO = 0.1;

export function createWebtoonLayout(pages: ComicPage[]): WebtoonLayout | null {
  const kept = pages.map((page, pageIndex) => {
    const bounds = contentBounds(page);
    return bounds ? { pageIndex, page, bounds, size: pageDimensions(page) } : null;
  }).filter((p): p is NonNullable<typeof p> => p !== null);
  if (!kept.length) { return null; }

  const width = Math.max(...kept.map(p => p.size.width));
  const scaledGaps = kept.flatMap(p => rowGaps(p.page).map(g => (g * width) / p.size.width));
  const gap = scaledGaps.length ? scaledGaps.reduce((a, b) => a + b, 0) / scaledGaps.length : PANEL_GAP;

  // The top gets a roomier margin than the joins. The bottom is tighter but still leaves room for
  // the "Made with Craftoon" label (drawn with a small inset) so it never overlaps a panel.
  const margin = Math.max(gap * 2, width * EDGE_MARGIN_RATIO);
  const bottomMargin = Math.max(gap, width * EDGE_MARGIN_RATIO / 2);
  let y = margin;
  const slices: WebtoonSlice[] = kept.map(p => {
    const scale = width / p.size.width;
    const slice = { pageIndex: p.pageIndex, cropTop: p.bounds.top, cropBottom: p.bounds.bottom, scale, y };
    y += (p.bounds.bottom - p.bounds.top) * scale + gap;
    return slice;
  });
  return { width, height: y - gap + bottomMargin, gap, margin, bottomMargin, slices };
}
