import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { parsePost } from "./parse.mjs";
import { profileNames, scheduledEventLinks, scheduledEventText } from "./sync.mjs";

test("メンバー欄に載っている人のプロフィールの名前を主催者名に使う", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "members-"));
  const write = (file, data) => fs.writeFileSync(path.join(dir, file), JSON.stringify(data));
  write("1.json", { discordId: "1", name: "ゆうげつ(26部長)", public: true });
  write("2.json", { discordId: "2", name: "非公開の人", public: false });
  write("_example.json", { discordId: "0", name: "例", public: true });
  fs.writeFileSync(path.join(dir, "3.json"), "{ 壊れたファイル");
  assert.deepEqual([...profileNames(dir)], [["1", "ゆうげつ"]]);
  assert.equal(profileNames(path.join(dir, "ない")).size, 0);
});

test("実際の content/members も読める", () => {
  for (const [id, name] of profileNames()) {
    assert.match(id, /^\d+$/);
    assert.ok(name.length > 0 && name.length <= 40);
  }
});

test("本文に貼られた Discord のイベントへのリンクを見つける", () => {
  // 実際の投稿と同じ形(招待リンクに ?event= が付く)
  assert.deepEqual(scheduledEventLinks("## オンラインでやります\nhttps://discord.gg/Knfm82Qr?event=1581889050821009549", "G"), [
    { guildId: "G", eventId: "1581889050821009549" },
  ]);
  assert.deepEqual(scheduledEventLinks("https://discord.com/events/111/222", "G"), [{ guildId: "111", eventId: "222" }]);
  assert.deepEqual(scheduledEventLinks("https://discord.gg/Knfm82Qr", "G"), []);
});

test("Discord のイベントの日時と場所を予定にする", () => {
  const online = { scheduled_start_time: "2026-12-20T04:00:00+00:00", scheduled_end_time: "2026-12-20T06:30:00+00:00", entity_type: 2 };
  assert.equal(scheduledEventText(online), "日時: 2026/12/20 13:00〜15:30\n場所: Discord");
  const outside = { scheduled_start_time: "2026-12-26T09:15:00+00:00", entity_type: 3, entity_metadata: { location: "365" } };
  assert.equal(scheduledEventText(outside), "日時: 2026/12/26 18:15\n場所: 365");

  const [e] = parsePost({ content: `${scheduledEventText(online)}\n## オンラインでやります`, postedAt: "2026-12-14T03:00:00Z", threadName: "もくもく会" });
  assert.deepEqual([e.date, e.start, e.end, e.place, e.title], ["2026-12-20", "13:00", "15:30", "Discord", "もくもく会"]);
});
