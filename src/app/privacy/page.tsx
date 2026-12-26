import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: legal.privacy.title,
  description: legal.privacy.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage doc={legal.privacy} />;
}
