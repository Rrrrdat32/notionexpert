import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/BuyButton";
import { TemplateGrid, Includes } from "@/components/TemplateGrid";
import { TemplatePreview } from "@/components/TemplatePreview";
import { Pill } from "@/components/Pill";
import { site } from "@/data/site";
import { categoryTone, getTemplate, priceLabel, templates, tierOf } from "@/data/templates";

type Params = { slug: string };

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return {};
  return {
    title: t.title,
    description: t.tagline,
    alternates: { canonical: `/templates/${t.slug}` },
    openGraph: { title: `${t.title} · ${site.name}`, description: t.tagline, url: `/templates/${t.slug}` },
  };
}

export default async function TemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();
  const related = templates.filter((x) => x.slug !== t.slug && (x.category === t.category || x.useCase === t.useCase)).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t.title,
    description: t.tagline,
    category: t.category,
    brand: { "@type": "Brand", name: site.name },
    offers: { "@type": "Offer", price: t.price, priceCurrency: "USD", availability: "https://schema.org/InStock" },
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-[13.5px] text-ink-muted">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/templates" className="hover:underline">Templates</Link> / <span className="text-ink-soft">{t.title}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="min-w-0">
          <div className="flex items-start gap-3">
            <span className="text-[48px] leading-none" aria-hidden="true">{t.icon}</span>
            <div>
              <h1 className="text-[32px] font-bold leading-tight tracking-[-0.015em] sm:text-[38px]">{t.title}</h1>
              <p className="mt-2 max-w-[640px] text-[16.5px] text-ink-soft">{t.tagline}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[13.5px] text-ink-soft">
            <Pill tone={categoryTone[t.category]}>{t.category}</Pill>
            <Pill>{t.useCase}</Pill>
            <span>{t.difficulty}</span>
            <span>·</span>
            <Includes t={t} />
          </div>

          <div className="mt-6">
            <TemplatePreview key={t.slug} t={t} />
          </div>

          <section className="mt-10" aria-labelledby="inc">
            <h2 id="inc" className="text-[22px] font-bold tracking-[-0.01em]">What’s included</h2>
            <p className="mt-1 text-[15px] text-ink-soft">{t.description}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-1">
              {t.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-[15px]"><span className="text-[#1C7C4D]" aria-hidden="true">✓</span>{h}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10" aria-labelledby="dbs">
            <h2 id="dbs" className="text-[22px] font-bold tracking-[-0.01em]">Databases breakdown</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {t.databases.map((d) => (
                <article key={d.name} className="rounded-[10px] bg-white p-4 shadow-block">
                  <h3 className="flex items-center gap-2 text-[16px] font-semibold"><span aria-hidden="true">{d.icon}</span>{d.name}</h3>
                  <p className="mt-2 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Properties</p>
                  <p className="mt-1 flex flex-wrap gap-1">{d.props.map((p) => <Pill key={p}>{p}</Pill>)}</p>
                  <p className="mt-3 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Views</p>
                  <p className="mt-1 flex flex-wrap gap-1">{d.views.map((v) => <Pill key={v} tone="blue">{v}</Pill>)}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="sops">
            <h2 id="sops" className="text-[22px] font-bold tracking-[-0.01em]">SOP pages included</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {t.sops.map((s) => (
                <article key={s.title} className="rounded-[10px] bg-white p-4 shadow-block">
                  <h3 className="text-[15.5px] font-semibold">📖 {s.title}</h3>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-ink-soft">
                    {s.steps.map((x) => <li key={x}>{x}</li>)}
                  </ol>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="who">
            <h2 id="who" className="text-[22px] font-bold tracking-[-0.01em]">Who it’s for</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-ink-soft">
              {t.forWho.map((w) => <li key={w}>{w}</li>)}
            </ul>
            {t.proof && (
              <p className="mt-4 rounded-md bg-accent-soft px-3 py-2 text-[13.5px] text-accent-ink">
                Built from real multi-site and content workflows used across{" "}
                <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="underline">Ofaba.com</a>.
              </p>
            )}
          </section>
        </div>

        <aside aria-label="Purchase" className="lg:sticky lg:top-[72px]">
          <div className="rounded-[12px] bg-white p-5 shadow-lift">
            <p className="text-[12px] font-medium uppercase tracking-wide text-ink-muted">{tierOf(t)}</p>
            <p className="mt-1 text-[34px] font-bold leading-none">{priceLabel(t)}</p>
            <p className="mt-1 text-[13px] text-ink-muted">{t.price === 0 ? "No payment needed" : "One-time price, no subscription"}</p>
            <div className="mt-4 flex flex-col [&>a]:w-full">
              <BuyButton item={t} price={t.price} large label={t.checkoutUrl ? (t.price === 0 ? "Duplicate to Notion" : "Buy & duplicate to Notion") : undefined} />
            </div>
            {!t.checkoutUrl && (
              <p className="mt-2 text-[12.5px] text-ink-muted">Checkout is coming soon. Send a request and you will get the duplicate link.</p>
            )}
            <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-[13.5px] text-ink-soft">
              <li>📦 {t.formats.join(" · ")}</li>
              <li>🗄️ <Includes t={t} /></li>
              <li>♾️ Lifetime use of your copy</li>
            </ul>
            <div className="mt-4 rounded-md bg-sidebar p-3 text-[12.5px] leading-relaxed text-ink-soft">
              <strong className="font-medium text-ink">Licence & refund.</strong> Use it in your own work; no reselling. If it cannot be duplicated or differs from its
              description, tell us within 14 days. <Link href="/licensing" className="text-accent hover:underline">Read the details</Link>.
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="rel">
          <h2 id="rel" className="text-[22px] font-bold tracking-[-0.01em]">You might also like</h2>
          <div className="mt-4"><TemplateGrid templates={related} cols="sm:grid-cols-2 lg:grid-cols-3" /></div>
        </section>
      )}
    </div>
  );
}
