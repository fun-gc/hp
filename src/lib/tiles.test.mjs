import assert from "node:assert/strict";
import test from "node:test";
import { tileSizes } from "./tiles.ts";

/** ブラウザの grid-auto-flow: dense と同じ入れ方で cols 列に置いて、最後の行までの空きマスを数える */
function holes(sizes, cols) {
  const used = [];
  for (const size of sizes) {
    const n = size ? 2 : 1;
    const right = size === "right" && cols === 4;
    const from = right ? 2 : 0;
    const to = right ? 2 : cols - n;
    place: for (let r = 0; ; r++) {
      for (let c = from; c <= to; c++) {
        const cells = [...Array(n * n).keys()].map((i) => [r + Math.floor(i / n), c + (i % n)]);
        if (cells.some(([y, x]) => used[y]?.[x])) continue;
        for (const [y, x] of cells) (used[y] ??= [])[x] = true;
        break place;
      }
    }
  }
  return used.reduce((sum, row) => sum + cols - row.filter(Boolean).length, 0);
}

test("タイルの数は、作品の数と同じ", () => {
  for (let n = 0; n <= 60; n++) assert.equal(tileSizes(n).length, n);
});

test("作品がいくつでも、すき間ができない(1 つと 3 つのときを除く)", () => {
  for (let n = 0; n <= 60; n++) {
    if (n === 1 || n === 3) continue;
    for (const cols of [2, 4]) assert.equal(holes(tileSizes(n), cols), 0, `${n} 作品、${cols} 列`);
  }
});
