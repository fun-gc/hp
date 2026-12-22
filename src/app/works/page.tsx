import type { Metadata } from "next";
import { PageHeading } from "@/components/Heading";
import { WorkLibrary } from "@/components/WorkLibrary";
import { getWorks } from "@/lib/content";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <>
      <PageHeading en="WORKS" />
      <div className="wrap py-16 sm:py-20">
        <WorkLibrary works={getWorks()} />
      </div>
    </>
  );
}
