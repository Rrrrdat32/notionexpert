import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/blocks";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a template, ask a question or get help with a purchase.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const email = site.contactEmail;
  const subject = encodeURIComponent("Notion Expert: template request");
  const body = encodeURIComponent("Template or bundle:\nYour question:\n");
  const btn = "inline-flex rounded-md bg-ink px-4 py-2.5 text-[14.5px] font-medium text-white hover:bg-[#2B2A26]";
  return (
    <Container className="pb-24 pt-12">
      <div className="text-[44px] leading-none" aria-hidden="true">✉️</div>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.015em]">Contact</h1>
      <p className="mt-2 max-w-[600px] text-[16px] text-ink-soft">
        Request a template or bundle, ask what is included, or get help with a purchase. Say which template you mean and what you are trying to do.
      </p>

      <div className="mt-6 rounded-[10px] bg-white p-5 shadow-block">
        {email ? (
          <>
            <p className="text-[15px]">Email us at <a className="text-accent hover:underline" href={`mailto:${email}`}>{email}</a>.</p>
            <a className={`${btn} mt-4`} href={`mailto:${email}?subject=${subject}&body=${body}`}>Write an email</a>
          </>
        ) : (
          <>
            <p className="text-[15px]">
              Checkout and a support inbox are being set up. Until then, send your request through{" "}
              <a className="text-accent hover:underline" href={site.parent.url} target="_blank" rel="noopener noreferrer">Ofaba.com</a>,
              mentioning the template you want.
            </p>
            <a className={`${btn} mt-4`} href={site.parent.url} target="_blank" rel="noopener noreferrer">Go to Ofaba.com</a>
          </>
        )}
      </div>

      <p className="mt-6 text-[14px] text-ink-soft">
        Before you write, the answers to common questions are in the <Link href="/#faq" className="text-accent hover:underline">FAQ</Link>, and refund rules are on the{" "}
        <Link href="/licensing" className="text-accent hover:underline">Licensing &amp; Refunds</Link> page.
      </p>
    </Container>
  );
}
