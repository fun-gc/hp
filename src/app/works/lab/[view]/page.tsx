import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/Heading";
import { getWorks } from "@/lib/content";
import { LabView } from "../LabView";
import { views } from "../views";
import "../lab.css";

export const dynamicParams = false;
export const metadata: Metadata = { title: "Works の見せ方の案", robots: { index: false } };

export function generateStaticParams() {
  return views.map((v) => ({ view: v.id }));
}

export default async function LabViewPage({ params }: PageProps<"/works/lab/[view]">) {
  const { view } = await params;
  const found = views.find((v) => v.id === view);
  if (!found) notFound();

  return (
    <>
      {/* 並べて比べる画面(iframe)の中では、ヘッダーや見出しを隠して一覧だけを見せる(lab.css) */}
      <script dangerouslySetInnerHTML={{ __html: 'if(self!==top)document.documentElement.dataset.embed=""' }} />
      <div className="lab-hide">
        <PageHeading en="WORKS" />
      </div>
      <LabView view={found.id} works={getWorks()} />
    </>
  );
}
