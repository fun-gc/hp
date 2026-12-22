import type { Metadata } from "next";
import { Overview } from "./Overview";

export const metadata: Metadata = { title: "Works の見せ方の案", robots: { index: false } };

export default function LabPage() {
  return <Overview />;
}
