import type { Metadata } from "next";
import { PageHeading, SubHead } from "@/components/Heading";
import { MemberCard } from "@/components/MemberCard";
import { getMedals, getMembers } from "@/lib/content";
import { memberStanding } from "@/lib/grade";

export const metadata: Metadata = { title: "Members" };

export default function MembersPage() {
  // 学年はビルドした日を基準に計算する。毎日 0:17(日本時間)に自動で再ビルドするので、4 月 1 日に繰り上がる(.github/workflows/daily-rebuild.yml)。
  const now = new Date();
  const medals = new Map(getMedals().map((m) => [m.id, m]));
  const members = getMembers()
    .map((m) => ({ member: m, standing: memberStanding(m.admissionYear, now, m.override) }))
    // order を付けた人(部長など)を先に、残りは学年の高い順・名前順に並べる
    .sort(
      (a, b) =>
        (a.member.order ?? Infinity) - (b.member.order ?? Infinity) ||
        b.standing.grade - a.standing.grade ||
        a.member.name.localeCompare(b.member.name, "ja"),
    );
  const active = members.filter((m) => !m.standing.alumni);
  const alumni = members.filter((m) => m.standing.alumni);

  const renderGrid = (list: typeof members) => (
    <div className="steps grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map(({ member, standing }) => (
        <MemberCard key={member.discordId} member={member} standing={standing} medals={member.medals.flatMap((id) => medals.get(id) ?? [])} />
      ))}
    </div>
  );

  return (
    <>
      <PageHeading en="MEMBERS" />
      <div className="wrap py-16 sm:py-20">
        {members.length === 0 ? (
          <p className="corner-ticks px-4 py-16 text-center text-muted">メンバー紹介は準備中です。</p>
        ) : (
          <div className="space-y-20">
            {active.length > 0 && renderGrid(active)}
            {alumni.length > 0 && (
              <section>
                <SubHead note={`${String(alumni.length).padStart(2, "0")} PLAYERS`}>Alumni</SubHead>
                {renderGrid(alumni)}
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
}
