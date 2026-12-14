import type { Medal, Member } from "@/lib/schema";
import { gradeEn, roleEn } from "@/lib/en";
import type { MemberStanding } from "@/lib/grade";

const medalColor: Record<Medal["color"], string> = {
  red: "bg-fun-red text-white",
  green: "bg-fun-green text-white",
  yellow: "bg-fun-yellow text-ink",
  ink: "bg-ink text-white",
};

export function MemberCard({
  member,
  standing,
  medals,
}: {
  member: Member;
  standing: MemberStanding;
  medals: Medal[];
}) {
  return (
    <article className="corner-ticks flex flex-col gap-4 border border-ink/25 bg-paper-2 p-5">
      <div className="flex items-center gap-4">
        {member.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- Discord のアバター画像をそのまま表示する
          <img src={member.avatarUrl} alt="" className="size-16 shrink-0 rounded-full bg-paper object-cover" loading="lazy" />
        ) : (
          <div className="grid size-16 shrink-0 place-items-center rounded-full bg-ink text-2xl font-bold text-white">
            {member.name.slice(0, 1)}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold">{member.name}</p>
          <p className="font-mono text-xs tracking-wider text-muted">{gradeEn(standing, member.override)}</p>
        </div>
      </div>

      {member.roles.length > 0 && (
        <ul className="flex flex-wrap gap-2 text-xs">
          {member.roles.map((r) => (
            <li key={r} className="border border-ink/40 px-2 py-0.5 font-mono text-xs font-medium tracking-wider">
              {roleEn[r]}
            </li>
          ))}
        </ul>
      )}

      {member.bio && <p className="text-sm leading-relaxed">{member.bio}</p>}

      {member.favoriteGames && member.favoriteGames.length > 0 && (
        <p className="text-sm">
          <span className="block font-mono text-[11px] tracking-[0.2em] text-muted">FAVORITE GAMES</span>
          {member.favoriteGames.join(" / ")}
        </p>
      )}

      {medals.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="メダル">
          {medals.map((m) => (
            <li key={m.id} title={m.description} className={`px-2 py-0.5 text-[13px] font-bold ${medalColor[m.color]}`}>
              ★ {m.name}
            </li>
          ))}
        </ul>
      )}

      {member.links && (
        <p className="mt-auto flex gap-4 font-mono text-[13px] font-medium tracking-wider">
          {member.links.x && (
            <a href={member.links.x} target="_blank" rel="noreferrer" className="hit relative px-0.5 hover:bg-fun-yellow">
              X
            </a>
          )}
          {member.links.github && (
            <a href={member.links.github} target="_blank" rel="noreferrer" className="hit relative px-0.5 hover:bg-fun-yellow">
              GitHub
            </a>
          )}
          {member.links.website && (
            <a href={member.links.website} target="_blank" rel="noreferrer" className="hit relative px-0.5 hover:bg-fun-yellow">
              Web
            </a>
          )}
        </p>
      )}
    </article>
  );
}
