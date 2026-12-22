// 日本語フォント(Noto Sans JP)を、サイトに出てくる文字だけに絞ったものを作る。ビルドの最初に next.config.ts から呼ぶ。
//
// 元のフォント(@fontsource-variable/noto-sans-jp)は、文字の範囲ごとに 100 個あまりのファイルに分かれている。1 文字でも使うと
// そのファイルを丸ごと読むので、ファイルごとに、使う文字だけを残した小さい写しを作る。
// 元の @font-face はそのまま残し、写しの @font-face をその後ろに並べる(src/app/layout.tsx)。同じ文字を両方が持つときは
// 後ろの写しが使われ、写しにない文字(編集画面で打った文字など)は元のファイルから出る。文字を拾い損ねても、少し重くなるだけで済む。
import fs from "node:fs";
import path from "node:path";
import subsetFont from "subset-font";
import ts from "typescript";

const PACKAGE = "node_modules/@fontsource-variable/noto-sans-jp";
/** 書き出し先。リポジトリには入れない(.gitignore) */
const OUT = "src/app/fonts/generated";

/** コメントを除いて、画面に出るかもしれない文字列(文字列とテンプレートと JSX の文字)だけを拾う */
export function codeText(source) {
  const parts = [];
  const visit = (node) => {
    if (ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) parts.push(node.text);
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile("source.tsx", source, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX));
  return parts.join("");
}

/** "U+3042-3044,U+4e00" を [[始め, 終わり], …] にする */
export function parseRange(range) {
  return range.split(",").map((part) => {
    const [from, to = from] = part.trim().slice(2).split("-");
    return [parseInt(from, 16), parseInt(to, 16)];
  });
}

/** パッケージの index.css から、ファイル名と文字の範囲の組を読む */
export function readFaces(css) {
  return [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map(([, body]) => ({
    file: body.match(/url\(\.\/files\/([^)]+)\)/)[1],
    ranges: parseRange(body.match(/unicode-range:\s*([^;]+)/)[1]),
  }));
}

function listFiles(dir, ext) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && ext.test(f.name) && !f.name.includes(".test."))
    .map((f) => path.join(f.parentPath, f.name));
}

/** サイトに出てくる文字のコード。編集画面だけに出る文字は、ふつうのページの重さを増やすので数えない */
function usedCodes(root) {
  const read = (file) => fs.readFileSync(file, "utf8");
  const code = listFiles(path.join(root, "src"), /\.tsx?$/).filter((f) => !/[\\/]admin[\\/]/.test(f));
  const text = [...listFiles(path.join(root, "content"), /\.(md|json)$/).map(read), ...code.map((f) => codeText(read(f)))].join("");
  // 数字や英字は、開いたときに組み立てる表示(日付、数え上げなど)にも出るので、いつも全部入れる
  const ascii = Array.from({ length: 0x7f - 0x20 }, (_, i) => 0x20 + i);
  return new Set([...ascii, ...Array.from(text, (ch) => ch.codePointAt(0)).filter((c) => c >= 0x20)]);
}

export async function buildFontSubset(root = process.cwd()) {
  const from = path.join(root, PACKAGE);
  const out = path.join(root, OUT);
  const codes = [...usedCodes(root)].sort((a, b) => a - b);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });

  const faces = [];
  let bytes = 0;
  for (const { file, ranges } of readFaces(fs.readFileSync(path.join(from, "index.css"), "utf8"))) {
    const mine = codes.filter((c) => ranges.some(([a, b]) => a <= c && c <= b));
    if (!mine.length) continue;
    const font = await subsetFont(fs.readFileSync(path.join(from, "files", file)), String.fromCodePoint(...mine), { targetFormat: "woff2" });
    fs.writeFileSync(path.join(out, file), font);
    bytes += font.length;
    faces.push(`@font-face {
  font-family: "Noto Sans JP Variable";
  font-style: normal;
  font-display: swap;
  font-weight: 100 900;
  src: url(./${file}) format("woff2-variations");
  unicode-range: ${mine.map((c) => `U+${c.toString(16)}`).join(",")};
}
`);
  }
  fs.writeFileSync(path.join(out, "noto-sans-jp.css"), faces.join(""));
  console.log(`[font] 日本語フォントを ${codes.length} 文字に絞りました(${faces.length} ファイル、${Math.round(bytes / 1024)} KB)`);
}
