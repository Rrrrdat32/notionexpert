import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: legal.terms.title,
  description: legal.terms.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={legal.terms} />;
}
