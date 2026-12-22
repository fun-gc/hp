import type { Metadata } from "next";
import { PageHeading } from "@/components/Heading";
import { WorkLibrary } from "@/components/WorkLibrary";
import { WorkTimeline } from "@/components/WorkTimeline";
import { getWorks } from "@/lib/content";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  const works = getWorks();
  return (
    <>
      <PageHeading en="WORKS" />
      {/* 広い画面では、一覧と大きな画面。狭い画面では、年度の帯の付いた一覧 */}
      <div className="wrap py-10 lg:py-20">
        <WorkLibrary works={works} className="max-lg:hidden" />
        <WorkTimeline works={works} className="lg:hidden" />
      </div>
    </>
  );
}
