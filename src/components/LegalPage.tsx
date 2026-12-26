import type { LegalDoc } from "@/data/legal";
import { site } from "@/data/site";
import { BlockRenderer, Container, PageHeader, PropertyList, PropertyRow } from "./blocks";
import { Pill } from "./Pill";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHeader icon={doc.icon} title={doc.title} description={doc.description} cover={doc.cover}>
        <PropertyList>
          <PropertyRow icon="◉" label="Type">
            <Pill tone="gray">SOP Doc</Pill>
          </PropertyRow>
          <PropertyRow icon="◷" label="Last edited">
            {site.edited}
          </PropertyRow>
        </PropertyList>
      </PageHeader>
      <Container className="pb-24 pt-4">
        <BlockRenderer blocks={doc.blocks} />
      </Container>
    </>
  );
}
