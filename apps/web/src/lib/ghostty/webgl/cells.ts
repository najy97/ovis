/**
 * The columns a cell of `cells` columns starting at column `x` shows in a grid `cols` wide: all of them inside the grid,
 * the half that fits for a wide cell on the last column (the DOM rows clip it there), none past the edge.
 */
export function shownCells(x: number, cells: number, cols: number): number {
  return Math.max(0, Math.min(cells, cols - x));
}

/**
 * Where a wide glyph's ink goes, in device pixels from its cell's left edge: laid out as the DOM rows lay it out
 * (glyphBox's fit), its fractional advance at its fitted size (`drawn`) centred in its two cells (`full` wide), then
 * clipped to the part of them the grid shows (`shown`, less on the last column). The atlas slot (`slot` wide) holds the
 * glyph at that size, so the box starts on a whole pixel and `sourceLeft` is the whole pixel of the slot it starts at:
 * the box reads `width` texels of the slot, one for each pixel, and none is stretched.
 */
export function wideGlyph(drawn: number, slot: number, full: number, shown: number): { left: number; width: number; sourceLeft: number } {
  const start = Math.round((full - drawn) / 2);
  const left = Math.max(0, start), right = Math.min(shown, start + slot);
  return { left, width: Math.max(0, right - left), sourceLeft: left - start };
}

type Span = readonly [number, number] | null;

/**
 * The selection a row draws, as the DOM draws it: the selection's rectangle under the row (`rect`, layers.ts
 * paintSelection), and the cells painted selected over it (`cells`, which give up their backgrounds and get readable
 * ink). The row over the first (`y` -1) shows its strip of the rectangle under cells painted unselected, as the DOM edge
 * row is built (domRows.ts).
 */
export function selectionSpans(y: number, selected: Span): { rect: Span; cells: Span } {
  return { rect: selected, cells: y < 0 ? null : selected };
}
