import assert from "node:assert/strict";
import test from "node:test";
import { tileSizes } from "./tiles.ts";

/** ブラウザの grid-auto-flow: dense と同じ入れ方で 4 列に置いて、最後の行までの空きマスを数える */
function holes(sizes) {
  const used = [];
  for (const size of sizes) {
    const n = size ? 2 : 1;
    const from = size === "right" ? 2 : 0;
    const to = size === "right" ? 2 : 4 - n;
    place: for (let r = 0; ; r++) {
      for (let c = from; c <= to; c++) {
        const cells = [...Array(n * n).keys()].map((i) => [r + Math.floor(i / n), c + (i % n)]);
        if (cells.some(([y, x]) => used[y]?.[x])) continue;
        for (const [y, x] of cells) (used[y] ??= [])[x] = true;
        break place;
      }
    }
  }
  return used.reduce((sum, row) => sum + 4 - row.filter(Boolean).length, 0);
}

test("タイルの数は、作品の数と同じ", () => {
  for (let n = 0; n <= 60; n++) assert.equal(tileSizes(n).length, n);
});

test("作品がいくつでも、すき間ができない(1 つと 3 つのときを除く)", () => {
  for (let n = 0; n <= 60; n++) if (n !== 1 && n !== 3) assert.equal(holes(tileSizes(n)), 0, `${n} 作品`);
});
