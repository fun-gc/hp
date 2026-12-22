import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { codeText, parseRange, readFaces } from "./font-subset.mjs";

test("コードからは、コメントを除いて画面に出る文字だけを拾う", () => {
  const text = codeText('// 注\nconst a = "甲"; /* 釈 */ const b = `乙${a}丙${a}丁`; const c = <p title="戊">己{/* 庚 */}</p>;');
  for (const ch of "甲乙丙丁戊己") assert.ok(text.includes(ch), ch);
  for (const ch of "注釈庚") assert.ok(!text.includes(ch), ch);
});

test("unicode-range を数の範囲に直す", () => {
  assert.deepEqual(parseRange("U+3042-3044, U+4e00"), [
    [0x3042, 0x3044],
    [0x4e00, 0x4e00],
  ]);
});

test("パッケージの CSS を読め、かなと漢字の入ったファイルが見つかる", () => {
  const faces = readFaces(fs.readFileSync("node_modules/@fontsource-variable/noto-sans-jp/index.css", "utf8"));
  assert.ok(faces.length > 100);
  for (const ch of "あ函A") {
    const code = ch.codePointAt(0);
    assert.ok(faces.some((f) => f.ranges.some(([a, b]) => a <= code && code <= b)), ch);
  }
});
