import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: legal.disclosure.title,
  description: legal.disclosure.description,
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return <LegalPage doc={legal.disclosure} />;
}
