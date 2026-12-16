import { createStoryboardLayout, templateSelectionAt, STORYBOARD_BAR_TOP, STORYBOARD_BAR_HEIGHT, GRID_LIMIT, GRID_CELL_SIZE } from '../src/utils/panelGrid';
import { paperLineYs } from '../src/utils/panelPaper';
import { PANEL_GAP, PANEL_PADDING } from '../src/utils/panelMetrics';

describe('createStoryboardLayout', () => {
  it('makes four rows of frame plus lined notes on a portrait page', () => {
    const panels = createStoryboardLayout({ width: 900, height: 1200 }, 'sb');
    expect(panels).toHaveLength(8);
    expect(panels.filter(panel => panel.paper === 'lined')).toHaveLength(4);
    expect(panels.filter(panel => panel.paper === undefined)).toHaveLength(4);
    expect(panels.every(panel => panel.layoutSource === 'template')).toBe(true);
  });

  it('makes three rows on a landscape page', () => {
    expect(createStoryboardLayout({ width: 1200, height: 900 }, 'sb')).toHaveLength(6);
  });

  it('keeps every panel inside the page without overlap', () => {
    for (const bounds of [{ width: 900, height: 1200 }, { width: 1200, height: 900 }]) {
      const panels = createStoryboardLayout(bounds, 'sb');
      for (const panel of panels) {
        expect(panel.x).toBeGreaterThanOrEqual(PANEL_PADDING - 1e-6);
        expect(panel.y).toBeGreaterThanOrEqual(PANEL_PADDING - 1e-6);
        expect(panel.x + panel.width).toBeLessThanOrEqual(bounds.width - PANEL_PADDING + 1e-6);
        expect(panel.y + panel.height).toBeLessThanOrEqual(bounds.height - PANEL_PADDING + 1e-6);
      }
      panels.forEach((a, i) => panels.slice(i + 1).forEach(b => {
        const apart = a.x + a.width <= b.x + 1e-6 || b.x + b.width <= a.x + 1e-6 ||
          a.y + a.height <= b.y + 1e-6 || b.y + b.height <= a.y + 1e-6;
        expect(apart).toBe(true);
      }));
    }
  });

  it('gives the notes panels ruled paper and no outline', () => {
    const notes = createStoryboardLayout({ width: 900, height: 1200 }, 'sb').filter(panel => panel.paper === 'lined');
    expect(notes.every(panel => panel.borderStyle === 'none')).toBe(true);
    const frames = createStoryboardLayout({ width: 900, height: 1200 }, 'sb').filter(panel => panel.paper === undefined);
    expect(frames.every(panel => panel.borderStyle === undefined)).toBe(true);
  });

  it('splits a landscape page evenly between the frame and the notes', () => {
    const [frame, notes] = createStoryboardLayout({ width: 1200, height: 900 }, 'sb');
    expect(frame.width).toBeCloseTo(notes.width);
  });

  it('keeps a portrait frame at 16:9, narrower than the notes column allows', () => {
    const [frame] = createStoryboardLayout({ width: 900, height: 1200 }, 'sb');
    expect(frame.width / frame.height).toBeCloseTo(16 / 9);
  });

  it('puts the frame on the left, notes on the right, separated by the standard gap', () => {
    const [frame, notes] = createStoryboardLayout({ width: 900, height: 1200 }, 'sb');
    expect(frame.x).toBe(PANEL_PADDING);
    expect(notes.x).toBeCloseTo(frame.x + frame.width + PANEL_GAP);
    expect(notes.y).toBe(frame.y);
    expect(notes.height).toBe(frame.height);
  });

  it('gives each panel a unique id', () => {
    const ids = createStoryboardLayout({ width: 900, height: 1200 }, 'sb').map(panel => panel.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('refuses a page that is too small', () => {
    expect(createStoryboardLayout({ width: 20, height: 20 }, 'sb')).toEqual([]);
  });
});

describe('templateSelectionAt', () => {
  const extent = GRID_LIMIT * GRID_CELL_SIZE;
  it('reads grid cells as before', () => {
    expect(templateSelectionAt(1, 1)).toEqual({ kind: 'grid', columns: 1, rows: 1 });
    expect(templateSelectionAt(extent - 1, extent - 1)).toEqual({ kind: 'grid', columns: 4, rows: 4 });
  });

  it('selects Storyboard inside the bar below the grid', () => {
    expect(templateSelectionAt(10, STORYBOARD_BAR_TOP + 1)).toEqual({ kind: 'storyboard' });
    expect(templateSelectionAt(extent - 1, STORYBOARD_BAR_TOP + STORYBOARD_BAR_HEIGHT - 1)).toEqual({ kind: 'storyboard' });
  });

  it('selects nothing in the gap, past the bar or outside', () => {
    expect(templateSelectionAt(10, extent + 1)).toBeNull();
    expect(templateSelectionAt(10, STORYBOARD_BAR_TOP + STORYBOARD_BAR_HEIGHT)).toBeNull();
    expect(templateSelectionAt(extent, STORYBOARD_BAR_TOP + 1)).toBeNull();
    expect(templateSelectionAt(-1, STORYBOARD_BAR_TOP + 1)).toBeNull();
  });
});

describe('paperLineYs', () => {
  it('puts the first and last lines on the edges with equal gaps near the spacing', () => {
    const lines = paperLineYs(305);
    expect(lines[0]).toBeCloseTo(2.5);
    expect(lines[lines.length - 1]).toBeCloseTo(302.5);
    expect(lines).toHaveLength(6);
    const gaps = lines.slice(1).map((y, i) => y - lines[i]);
    gaps.forEach(g => { expect(g).toBeCloseTo(gaps[0]); expect(Math.abs(g - 56)).toBeLessThan(8); });
  });

  it('draws nothing for a panel shorter than one line', () => {
    expect(paperLineYs(20, 28)).toEqual([]);
    expect(paperLineYs(NaN)).toEqual([]);
  });
});
