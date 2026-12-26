import Link from "next/link";
import { Container } from "@/components/blocks";

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="text-[56px] leading-none" aria-hidden="true">
        🧭
      </div>
      <h1 className="mt-4 text-[30px] font-bold tracking-[-0.01em]">This page isn&apos;t in the workspace</h1>
      <p className="mt-2 text-[16px] text-ink-soft">It may have moved, or the link is mistyped.</p>
      <Link href="/" className="mt-6 inline-flex rounded-md bg-ink px-3.5 py-2 text-[14px] text-white hover:bg-[#2B2A26]">
        Back to Ofaba Projects
      </Link>
    </Container>
  );
}
