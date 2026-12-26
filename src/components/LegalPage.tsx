import type { LegalDoc } from "@/data/legal";
import { site } from "@/data/site";
import { BlockRenderer, Container } from "./blocks";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <Container className="pb-24 pt-12">
      <div className="text-[44px] leading-none" aria-hidden="true">
        {doc.icon}
      </div>
      <h1 className="mt-3 text-[34px] font-bold leading-tight tracking-[-0.015em]">{doc.title}</h1>
      <p className="mt-2 max-w-[640px] text-[16px] text-ink-soft">{doc.description}</p>
      <p className="mt-1 text-[13px] text-ink-muted">Last edited {site.edited}</p>
      <hr className="my-6 border-line" />
      <BlockRenderer blocks={doc.blocks} />
    </Container>
  );
}
