import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { BuyButton } from "@/components/BuyButton";
import { TemplateGrid } from "@/components/TemplateGrid";
import { TemplatePreview } from "@/components/TemplatePreview";
import { Pill } from "@/components/Pill";
import {
  bundlePricing,
  bundles,
  categories,
  categoryTone,
  faqs,
  getTemplate,
  priceLabel,
  templates,
} from "@/data/templates";

const categoryIcon: Record<(typeof categories)[number], string> = {
  "Content & SEO": "✍️",
  "Business & Clients": "🤝",
  "Web Projects": "🚀",
  Productivity: "🎯",
  Finance: "💰",
};

export default function Home() {
  const featured = templates.filter((t) => t.featured);
  const heroTemplate = getTemplate("content-calendar-seo-planner") ?? templates[0];
  const paid = templates.filter((t) => t.price > 0).length;

  return (
    <>
      <section className="border-b border-line bg-[radial-gradient(rgba(14,14,14,0.07)_1px,transparent_1px)] [background-size:18px_18px]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-16">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] text-ink shadow-block">
              <span aria-hidden="true">🎓</span> {templates.length} Notion templates · {paid} paid · 1 free
            </p>
            <h1 className="mt-4 text-[38px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
              Notion templates that run your content, clients and launches.
            </h1>
            <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-ink-soft">
              Ready-made workspaces built by a Notion expert. Click through a live preview of every database, view and SOP, then duplicate the one you like
              into your own Notion.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/templates" className="inline-flex rounded-md bg-ink px-5 py-3 text-[15.5px] font-medium text-white hover:bg-[#2B2A26]">
                Browse Templates
              </Link>
              <Link href="/#bundles" className="inline-flex rounded-md px-5 py-3 text-[15.5px] font-medium shadow-[0_0_0_1px_rgba(55,53,47,0.2)] hover:bg-hover">
                See bundle deals
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px] text-ink-soft">
              <li>✓ Live preview before you buy</li>
              <li>✓ One-time price, no subscription</li>
              <li>✓ Duplicate into your own Notion</li>
            </ul>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="mb-2 text-[13px] text-ink-muted">Try it: this is the real preview of “{heroTemplate.title}”.</p>
            <TemplatePreview t={heroTemplate} compact />
          </FadeIn>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-[1240px] scroll-mt-20 px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-[28px] font-bold tracking-[-0.015em]">Featured templates</h2>
            <p className="mt-1 text-[15px] text-ink-soft">The most used starting points. Open a live preview on any card.</p>
          </div>
          <Link href="/templates" className="text-[14.5px] text-accent hover:underline">
            View all {templates.length} templates →
          </Link>
        </div>
        <div className="mt-6">
          <TemplateGrid templates={featured} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      <section id="categories" className="scroll-mt-20 border-y border-line bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <h2 className="text-[28px] font-bold tracking-[-0.015em]">Shop by category</h2>
          <div className="mt-6 space-y-6">
            {categories.map((c) => {
              const list = templates.filter((t) => t.category === c);
              return (
                <div key={c} className="grid gap-3 md:grid-cols-[220px_1fr] md:items-start">
                  <div>
                    <p className="text-[22px]" aria-hidden="true">{categoryIcon[c]}</p>
                    <h3 className="text-[17px] font-semibold">{c}</h3>
                    <p className="text-[13px] text-ink-muted">{list.length} {list.length === 1 ? "template" : "templates"}</p>
                    <Link href={`/templates?category=${encodeURIComponent(c)}`} className="mt-1 inline-block text-[13.5px] text-accent hover:underline">
                      Filter this category →
                    </Link>
                  </div>
                  <ul className="flex gap-3 overflow-x-auto pb-1">
                    {list.map((t) => (
                      <li key={t.slug} className="w-[260px] shrink-0">
                        <Link href={`/templates/${t.slug}`} className="block h-full rounded-lg bg-canvas p-3.5 shadow-block hover:shadow-lift">
                          <div className="flex items-center gap-2">
                            <span className="text-[20px]" aria-hidden="true">{t.icon}</span>
                            <span className="ml-auto text-[14px] font-semibold">{priceLabel(t)}</span>
                          </div>
                          <p className="mt-1.5 text-[14.5px] font-medium leading-snug">{t.title}</p>
                          <div className="mt-1.5"><Pill tone={categoryTone[t.category]}>{t.useCase}</Pill></div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="bundles" className="mx-auto max-w-[1240px] scroll-mt-20 px-4 py-14 sm:px-6">
        <h2 className="text-[28px] font-bold tracking-[-0.015em]">Bundle deals</h2>
        <p className="mt-1 text-[15px] text-ink-soft">Buy templates together and pay less than the separate prices.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse overflow-hidden rounded-[10px] bg-white text-left shadow-block">
            <caption className="sr-only">Bundle comparison</caption>
            <thead>
              <tr className="border-b border-line align-top">
                <th scope="col" className="w-[160px] p-4 text-[13px] font-normal text-ink-muted">Compare</th>
                {bundles.map((b) => (
                  <th key={b.slug} scope="col" className="p-4">
                    <span className="text-[24px]" aria-hidden="true">{b.icon}</span>
                    <span className="block text-[17px] font-semibold">{b.name}</span>
                    <span className="block text-[13px] font-normal text-ink-soft">{b.pitch}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {(
                [
                  ["Best for", (b: (typeof bundles)[number]) => b.bestFor],
                  ["Templates", (b: (typeof bundles)[number]) => String(bundlePricing(b).items.length)],
                  ["Databases", (b: (typeof bundles)[number]) => String(bundlePricing(b).databases)],
                  ["SOP pages", (b: (typeof bundles)[number]) => String(bundlePricing(b).sops)],
                  ["Separate price", (b: (typeof bundles)[number]) => `$${bundlePricing(b).total}`],
                  ["You save", (b: (typeof bundles)[number]) => `${Math.round(b.discount * 100)}% ($${bundlePricing(b).save})`],
                ] as const
              ).map(([label, fn]) => (
                <tr key={label} className="border-b border-line">
                  <th scope="row" className="p-3 pl-4 text-[13.5px] font-normal text-ink-muted">{label}</th>
                  {bundles.map((b) => (
                    <td key={b.slug} className="p-3 pl-4">{fn(b)}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-b border-line">
                <th scope="row" className="p-3 pl-4 align-top text-[13.5px] font-normal text-ink-muted">Includes</th>
                {bundles.map((b) => (
                  <td key={b.slug} className="p-3 pl-4 align-top text-[13.5px] text-ink-soft">
                    <ul className="space-y-1">
                      {bundlePricing(b).items.map((t) => (
                        <li key={t.slug}>
                          <Link href={`/templates/${t.slug}`} className="hover:underline">{t.icon} {t.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 text-[13.5px] font-normal text-ink-muted">Bundle price</th>
                {bundles.map((b) => (
                  <td key={b.slug} className="p-4">
                    <span className="block text-[26px] font-bold">${bundlePricing(b).price}</span>
                    <span className="mt-2 inline-block"><BuyButton item={b} price={bundlePricing(b).price} label={b.checkoutUrl ? `Buy ${b.name}` : `Request ${b.name}`} /></span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 border-t border-line bg-white">
        <div className="mx-auto max-w-[820px] px-4 py-14 sm:px-6">
          <h2 className="text-[28px] font-bold tracking-[-0.015em]">Frequently asked questions</h2>
          <div className="mt-5 divide-y divide-[rgba(55,53,47,0.09)] border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-3">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-[16px] font-medium [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="text-ink-muted transition-transform group-open:rotate-90">▸</span>
                  {f.q}
                </summary>
                <p className="mt-2 pl-5 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="rounded-[18px] bg-ink px-6 py-12 text-center text-white sm:px-12">
          <Image src="/logo-white.png" alt="" width={557} height={240} className="mx-auto mb-6 h-14 w-auto" />
          <h2 className="text-[26px] font-bold tracking-[-0.01em]">Start with the free weekly planner</h2>
          <p className="mx-auto mt-2 max-w-[520px] text-[15.5px] text-white/75">See how a Notion Expert template feels before you spend anything.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/templates/weekly-planner-goals" className="rounded-md bg-white px-5 py-3 text-[15px] font-medium text-ink hover:bg-white/90">
              Get the free template
            </Link>
            <Link href="/templates" className="rounded-md px-5 py-3 text-[15px] font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.35)] hover:bg-white/10">
              Browse all templates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
