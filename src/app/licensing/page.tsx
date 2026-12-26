import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata: Metadata = { title: legal.licensing.title, description: legal.licensing.description, alternates: { canonical: "/licensing" } };

export default function Page() {
  return <LegalPage doc={legal.licensing} />;
}
