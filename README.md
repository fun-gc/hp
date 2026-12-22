# FUNGC 公式サイト

公立はこだて未来大学のゲーム制作サークル **FUNGC**(FUN Game Creators)の公式サイト([fungc.org](https://fungc.org))のリポジトリです。

- 文章や予定を更新したい → [CONTRIBUTING.md](./CONTRIBUTING.md)(Discord でログインする編集画面 https://fungc.org/admin/ か、GitHub の画面で編集できます)
- 編集画面(/admin)の仕組みと設定 → [docs/admin.md](./docs/admin.md)
- 公開の仕組み → [docs/deploy-cloudflare.md](./docs/deploy-cloudflare.md)
- Discord Bot 連携の設計 → [docs/discord-bot.md](./docs/discord-bot.md)
- 入部・見学フォームと Discord 招待の自動送信 → [docs/join-form.md](./docs/join-form.md)

## 構成

| 場所 | 中身 |
| --- | --- |
| `content/news/*.md` | お知らせ(Markdown) |
| `content/works/*.md` | 作品紹介 |
| `content/schedule.json` | 講座・イベントの日程(講座ページのカレンダーに出る) |
| `content/discord-events.json` | Discord のメンバー募集チャンネルからビルド時に作る日程(リポジトリには入れない) |
| `content/members/<DiscordのID>.json` | メンバーのプロフィール(Discord の `/profile` か編集画面から登録する) |
| `content/medals.json` | メダルの定義(条件は運用を見て決める) |
| `src/app/` | 各ページ |
| `src/components/` | 部品(ロゴ、カレンダー、カードなど) |
| `src/lib/font-subset.mjs` | 日本語フォントを使う文字だけに絞る処理。ビルドの最初に動き、`src/app/fonts/generated/` に書き出す(リポジトリには入れない) |
| `src/lib/site.ts` | 連絡先やリンクなど、サイト全体の設定 |
| `bot/` | Discord Bot(`bot/calendar/` は募集チャンネルの予定の読み込み、`bot/members/` は `/profile` コマンド)と、編集画面の API(`bot/admin/`) |
| `functions/` | Cloudflare Pages Functions。`/api/discord`(`/profile`)と `/api/admin/*`(編集画面)の受け口 |

## 手元で動かす

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # out/ に静的ファイルを書き出す
npm test        # Bot と編集画面の API(bot/**/*.test.mjs)、日付・学年・ミニゲームの中身(src/**/*.test.mjs)のテスト
```

Next.js(App Router)+ Tailwind CSS で作り、`output: "export"` で静的な HTML として書き出して Cloudflare Pages に置いています。

## 変更の流れ

1. ブランチを作って変更する(GitHub の画面で編集すると自動でブランチと PR を作れます)
2. Pull Request を作ると、CI のビルドと Cloudflare Pages のプレビュー URL が付きます
3. 運営メンバー 1 人が確認して承認したら `main` にマージ → 本番(fungc.org)に自動で反映
