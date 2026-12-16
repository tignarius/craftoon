import { createWebtoonLayout, rowGaps, contentBounds } from '../src/utils/webtoonLayout';
import { ComicPage } from '../src/types/comic';

const panel = (id: string, x: number, y: number, width: number, height: number) => ({ id, x, y, width, height });
const page = (panels: ReturnType<typeof panel>[], extra: Partial<ComicPage> = {}): ComicPage =>
  ({ id: 'p', panels, bubbles: [], ...extra });

describe('rowGaps', () => {
  it('measures gaps between rows and treats side-by-side panels as one row', () => {
    const p = page([panel('a', 0, 20, 100, 100), panel('b', 120, 30, 100, 90), panel('c', 0, 140, 220, 50), panel('d', 0, 230, 220, 50)]);
    expect(rowGaps(p)).toEqual([20, 40]);
  });
  it('returns nothing for a single row', () => {
    expect(rowGaps(page([panel('a', 0, 0, 10, 10), panel('b', 20, 0, 10, 10)]))).toEqual([]);
  });
});

describe('contentBounds', () => {
  it('covers panels, bubbles with tails and sized stickers', () => {
    const p = page([panel('a', 0, 50, 100, 100)], {
      bubbles: [{ id: 'b', x: 0, y: 20, width: 50, height: 30, text: '', tailY: 180 }],
      stickers: [{ id: 's', x: 0, y: 160, height: 60 }],
    });
    expect(contentBounds(p)).toEqual({ top: 20, bottom: 220 });
  });
  it('is null for an empty page', () => { expect(contentBounds(page([]))).toBeNull(); });
});

describe('createWebtoonLayout', () => {
  it('joins pages with the average in-page row gap and crops outer margins', () => {
    const a = page([panel('a1', 50, 100, 800, 300), panel('a2', 50, 430, 800, 300)]); // gap 30
    const b = page([panel('b1', 50, 80, 800, 300), panel('b2', 50, 430, 800, 300)]); // gap 50
    const layout = createWebtoonLayout([a, b])!;
    expect(layout.gap).toBe(40);
    expect(layout.width).toBe(900);
    expect(layout.margin).toBe(90); // roomier than the joins: 10% of the width
    expect(layout.bottomMargin).toBe(45); // half of that, just enough for the label
    expect(layout.slices[0]).toMatchObject({ cropTop: 100, cropBottom: 730, y: 90 });
    expect(layout.slices[1]).toMatchObject({ cropTop: 80, cropBottom: 730, y: 90 + 630 + 40 });
    expect(layout.height).toBe(90 + 630 + 40 + 650 + 45);
  });

  it('falls back to the default gap when no page has two rows and skips empty pages', () => {
    const layout = createWebtoonLayout([page([panel('a', 0, 0, 900, 500)]), page([]), page([panel('b', 0, 10, 900, 500)])])!;
    expect(layout.slices.map(s => s.pageIndex)).toEqual([0, 2]);
    expect(layout.gap).toBeGreaterThan(0);
  });

  it('scales pages to one common width if their sizes ever differ', () => {
    const wide = page([panel('a', 0, 0, 1188, 400)]); // content widens the page to 1200
    const narrow = page([panel('b', 0, 0, 888, 400)]);
    const layout = createWebtoonLayout([wide, narrow])!;
    expect(layout.width).toBe(1200);
    expect(layout.slices[1].scale).toBeCloseTo(1200 / 900);
  });

  it('returns null when every page is empty', () => { expect(createWebtoonLayout([page([])])).toBeNull(); });
});
