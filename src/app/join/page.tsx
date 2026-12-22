import type { Metadata } from "next";
import { PageHeading, SectionHead, SubHead } from "@/components/Heading";
import { NightStage } from "@/components/NightStage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "入部案内" };

const steps = [
  { title: "フォームで入部・見学を申し込む", text: "フォームで希望する内容を選んで、名前とメールアドレスを入れてください。相談は下の連絡先でも受け付けています。" },
  { title: "メールを確認して Discord に参加", text: "@fun.ac.jp のアドレスで申し込むと、学内メールに Discord の招待リンクが自動で届きます。そこからサーバーに入ってください。" },
  { title: "講座やチームに参加", text: "講座で Unity の基本を覚えながら、展示やチーム開発にも加われます。" },
];

export default function JoinPage() {
  return (
    <>
      <PageHeading en="JOIN" lead="入部や見学の申し込みは、Google フォームからどうぞ。" />

      <div className="wrap grid gap-16 py-16 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <section aria-labelledby="join-form-heading">
          <SubHead id="join-form-heading">入部・見学の申し込み</SubHead>
          {site.joinFormUrl ? (
            <a
              href={site.joinFormUrl}
              target="_blank"
              rel="noreferrer"
              className="sweep inline-flex items-center gap-3 px-7 py-4 text-lg font-extrabold text-ink [--sweep-from:var(--color-fun-yellow)] [--sweep-to:var(--color-ink)] hover:text-white"
            >
              申し込む
              <span className="text-base" aria-hidden="true">
                ↗
              </span>
              <span className="sr-only">(Google フォームが新しいタブで開きます)</span>
            </a>
          ) : (
            <p className="font-bold">いまはフォームを準備中です。下の連絡先からお問い合わせください。</p>
          )}
        </section>

        <section aria-labelledby="join-steps-heading">
          <SubHead id="join-steps-heading">参加までの流れ</SubHead>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-ink/25 py-5 first:pt-0">
                <span className="grid size-10 place-items-center bg-ink text-xl font-extrabold text-white" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-lg font-extrabold">{s.title}</p>
                  <p className="leading-relaxed text-ink-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* トップの「入部案内」と同じ、夜の建物 */}
      <div id="contact" className="scroll-mt-16">
        <NightStage labelledBy="contact-heading">
          <SectionHead ja="お問い合わせ" en="CONTACT" invert id="contact-heading" />
          <p className="max-w-md leading-relaxed text-white/90">
            入部や見学の相談、展示や取材の連絡はこちらからどうぞ。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {site.contactFormUrl && (
              <a
                href={site.contactFormUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-fun-yellow px-6 py-3 font-extrabold text-ink transition-colors hover:bg-white"
              >
                お問い合わせフォーム
              </a>
            )}
            <a href={`mailto:${site.email}`} className="border border-white px-6 py-3 font-bold transition-colors hover:bg-white hover:text-ink">
              {site.email}
            </a>
          </div>
        </NightStage>
      </div>
    </>
  );
}
