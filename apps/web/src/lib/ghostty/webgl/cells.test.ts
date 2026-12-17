import { expect, test } from "bun:test";
import { selectionSpans, shownCells, wideGlyph } from "./cells.ts";

test("a wide glyph drawn at its fitted size is centred in its two cells on a whole pixel and reads its slot texel for pixel", () => {
  // 20.1px of fitted ink in a 21px slot, centred in 28px: from 3.95, so from pixel 4, all 21 texels of the slot read
  expect(wideGlyph(20.1, 21, 28, 28)).toEqual({ left: 4, width: 21, sourceLeft: 0 });
  expect(wideGlyph(16.08, 17, 20, 20)).toEqual({ left: 2, width: 17, sourceLeft: 0 });
  // a slot wider than the ink (the font's advance over two cells) is clipped to the cells, never stretched into them
  expect(wideGlyph(15, 30, 28, 28)).toEqual({ left: 7, width: 21, sourceLeft: 0 });
});

test("a wide glyph wider than its two cells stays centred, as the DOM row centres it, and is cropped to them on both sides", () => {
  expect(wideGlyph(34, 34, 28, 28)).toEqual({ left: 0, width: 28, sourceLeft: 3 });
  // a fractional overhang starts on a whole texel of the slot
  expect(wideGlyph(33.4, 34, 28, 28)).toEqual({ left: 0, width: 28, sourceLeft: 3 });
});

test("a wide glyph on the last column is laid out over its two cells and clipped to the one shown", () => {
  expect(wideGlyph(20, 20, 28, 14)).toEqual({ left: 4, width: 10, sourceLeft: 0 });
  expect(wideGlyph(34, 34, 28, 14)).toEqual({ left: 0, width: 14, sourceLeft: 3 });
});

test("a cell inside the grid shows all its columns", () => {
  expect(shownCells(0, 1, 80)).toBe(1);
  expect(shownCells(78, 2, 80)).toBe(2);
});

test("a wide cell that starts on the last column shows the half that fits, as the DOM rows clip it", () => {
  expect(shownCells(79, 2, 80)).toBe(1);
});

test("a grid row's selected cells give up their backgrounds over the selection, as the DOM rows paint them", () => {
  expect(selectionSpans(3, [2, 9])).toEqual({ rect: [2, 9], cells: [2, 9] });
  expect(selectionSpans(0, null)).toEqual({ rect: null, cells: null });
});

test("the row over the first shows its strip of the selection under cells painted unselected, as the DOM edge row is", () => {
  expect(selectionSpans(-1, [0, 5])).toEqual({ rect: [0, 5], cells: null });
});

test("a cell past the grid's last column shows nothing", () => {
  expect(shownCells(80, 1, 80)).toBe(0);
  expect(shownCells(81, 2, 80)).toBe(0);
});
