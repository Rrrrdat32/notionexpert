import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { Arrow, CountUp, Doodle, FloatPill, Highlight, Marquee, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { Pill } from "@/components/Pill";
import { TemplateGrid } from "@/components/TemplateGrid";
import { TemplatePreview } from "@/components/TemplatePreview";
import {
  bundlePricing,
  bundles,
  categories,
  categoryTone,
  countDatabases,
  countSops,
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

const steps = [
  { n: "01", icon: "👀", title: "Click through the live preview", body: "Open every database, view and SOP page before you pay. What you see is what you get." },
  { n: "02", icon: "📥", title: "Duplicate it into your Notion", body: "One click copies the whole workspace into your own account. Free plan works too." },
  { n: "03", icon: "⚡", title: "Run your week from it", body: "Fill in your own content, clients or launches. The views and formulas are already set up." },
];

function Sparkle({ className = "", delay = "0s" }: { className?: string; delay?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={"ne-twinkle pointer-events-none absolute h-5 w-5 " + className} style={{ animationDelay: delay }} aria-hidden="true">
      <path d="M12 2 C12.8 8.5 15.5 11.2 22 12 C15.5 12.8 12.8 15.5 12 22 C11.2 15.5 8.5 12.8 2 12 C8.5 11.2 11.2 8.5 12 2 Z" fill="#0E0E0E" />
    </svg>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal>
      <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[12.5px] font-medium uppercase tracking-[0.08em] text-ink-soft shadow-block">{kicker}</p>
      <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[42px]">{title}</h2>
      {sub && <p className="mt-3 max-w-[560px] text-[16.5px] leading-relaxed text-ink-soft">{sub}</p>}
    </Reveal>
  );
}

export default function Home() {
  const featured = templates.filter((t) => t.featured);
  const heroTemplate = getTemplate("content-calendar-seo-planner") ?? templates[0];
  const totalDbs = templates.reduce((a, t) => a + countDatabases(t), 0);
  const totalSops = templates.reduce((a, t) => a + countSops(t), 0);

  return (
    <>
      {/* HERO */}
      <section className="relative px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <Sparkle className="left-[8%] top-[18%]" />
        <Sparkle className="right-[10%] top-[12%]" delay="0.9s" />
        <Sparkle className="left-[46%] top-[6%] h-3 w-3" delay="1.6s" />

        <Doodle src="/illustrations/reader.png" w={647} h={517} className="pointer-events-none absolute left-[1%] top-[120px] hidden w-[230px] xl:block 2xl:left-[4%] 2xl:w-[270px]" delay={0.5} priority />
        <Doodle src="/illustrations/astronaut.png" w={810} h={840} className="pointer-events-none absolute right-[1%] top-[80px] hidden w-[220px] xl:block 2xl:right-[4%] 2xl:w-[260px]" delay={0.7} priority />

        <div className="relative mx-auto max-w-[860px] text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13.5px] text-ink shadow-block">
              <span aria-hidden="true">🎓</span> Built by a Notion expert · {templates.length} ready-made templates
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] min-[400px]:text-[42px] sm:text-[64px] lg:text-[76px]">
              Your work, organised by{" "}
              <Highlight>
                Notion templates<span aria-hidden="true" className="hidden sm:inline"> ✨</span>
              </Highlight>{" "}
              that just work.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-[600px] text-[17.5px] leading-relaxed text-ink-soft sm:text-[19px]">
              Content calendars, client CRMs, launch trackers and planners. Click through a live preview of every template, then duplicate it into your own Notion.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/templates" className="ne-cta inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[16px] font-medium text-white shadow-[4px_4px_0_0_#F2A7BB] transition-transform hover:-translate-y-0.5">
                Browse templates <span className="ne-cta-arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/templates/weekly-planner-goals" className="inline-flex rounded-full bg-white px-7 py-3.5 text-[16px] font-medium shadow-block transition-transform hover:-translate-y-0.5">
                Try the free one
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-16 max-w-[980px]">
          <FloatPill className="-left-2 -top-8 hidden sm:block lg:-left-16" delay={0.9} rotate={-6}>
            👀 Live preview, try it
          </FloatPill>
          <Arrow dir="down" className="absolute -left-1 top-0 hidden h-16 w-20 sm:block lg:-left-10" delay={1.1} />
          <FloatPill className="-right-2 -top-10 hidden sm:block lg:-right-14" delay={1.2} rotate={5}>
            💸 One-time price
          </FloatPill>
          <FloatPill className="-bottom-5 right-8 hidden md:block" delay={1.5} rotate={-3}>
            📥 Duplicate in 1 click
          </FloatPill>
          <Reveal delay={0.4} y={40}>
            <div className="rounded-[22px] bg-white p-2 shadow-pop sm:p-3">
              <div className="mb-2 flex items-center gap-1.5 px-2 pt-1">
                <span className="h-3 w-3 rounded-full bg-[#F2A7BB]" />
                <span className="h-3 w-3 rounded-full bg-[#F5D98B]" />
                <span className="h-3 w-3 rounded-full bg-[#A8D8B9]" />
                <span className="ml-3 truncate text-[12.5px] text-ink-muted">{heroTemplate.icon} {heroTemplate.title}</span>
              </div>
              <TemplatePreview t={heroTemplate} compact />
            </div>
          </Reveal>
        </div>
      </section>

      {/* TICKER */}
      <section aria-label="Templates in the store" className="border-y-[1.5px] border-ink bg-[#F6E3E7]/70">
        <Marquee items={templates.map((t) => (
          <>
            <span aria-hidden="true">{t.icon}</span> {t.title}
          </>
        ))} />
      </section>

      {/* HOW IT WORKS */}
      <section className="relative mx-auto max-w-[1160px] px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionTitle kicker="How it works" title={<>From preview to <Highlight>running system</Highlight> in minutes</>} />
            <Stagger className="mt-8 space-y-4">
              {steps.map((s) => (
                <StaggerItem key={s.n}>
                  <div className="group flex gap-4 rounded-[18px] bg-white p-5 shadow-block transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F6E3E7] text-[22px] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true">{s.icon}</span>
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.1em] text-ink-muted">STEP {s.n}</p>
                      <h3 className="text-[19px] font-semibold">{s.title}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{s.body}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="relative">
            <Doodle src="/illustrations/planner.png" w={900} h={498} className="mx-auto w-full max-w-[520px]" />
            <Arrow dir="curl" className="absolute -left-4 bottom-0 hidden h-16 w-24 lg:block" delay={0.6} />
            <Reveal delay={0.3}>
              <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { n: templates.length, l: "templates" },
                  { n: totalDbs, l: "databases" },
                  { n: totalSops, l: "SOP pages" },
                ].map((x) => (
                  <div key={x.l} className="rounded-[16px] bg-white px-2 py-4 shadow-block">
                    <dt className="sr-only">{x.l}</dt>
                    <dd className="font-serif text-[34px] font-bold leading-none"><CountUp to={x.n} /></dd>
                    <dd className="mt-1 text-[12.5px] text-ink-muted">{x.l}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" className="relative mx-auto max-w-[1160px] scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle kicker="⭐ Featured" title={<>The <Highlight>most loved</Highlight> templates</>} sub="The most used starting points. Open a live preview on any card." />
          <Reveal delay={0.2}>
            <Link href="/templates" className="ne-cta inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[14.5px] font-medium shadow-block hover:-translate-y-0.5 transition-transform">
              View all {templates.length} templates <span className="ne-cta-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-10">
          <TemplateGrid templates={featured} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="relative scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-[1160px] rounded-[28px] bg-white/80 p-6 shadow-block backdrop-blur-[2px] sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_300px]">
            <SectionTitle kicker="Categories" title={<>Pick what you want to <Highlight>organise</Highlight></>} sub="Every template is filed under one job. Jump straight to yours." />
            <Doodle src="/illustrations/reader.png" w={647} h={517} className="mx-auto hidden w-[260px] md:block" />
          </div>
          <Stagger className="mt-10 space-y-6">
            {categories.map((c) => {
              const list = templates.filter((t) => t.category === c);
              return (
                <StaggerItem key={c} className="grid gap-3 md:grid-cols-[220px_1fr] md:items-start">
                  <div>
                    <p className="text-[26px]" aria-hidden="true">{categoryIcon[c]}</p>
                    <h3 className="text-[19px] font-semibold">{c}</h3>
                    <p className="text-[13px] text-ink-muted">{list.length} {list.length === 1 ? "template" : "templates"}</p>
                    <Link href={"/templates?category=" + encodeURIComponent(c)} className="mt-1 inline-block text-[13.5px] text-accent hover:underline">
                      Filter this category →
                    </Link>
                  </div>
                  <ul className="flex gap-3 overflow-x-auto px-1 pb-3 pt-1">
                    {list.map((t) => (
                      <li key={t.slug} className="w-[260px] shrink-0">
                        <Link href={"/templates/" + t.slug} className="group block h-full rounded-[16px] bg-canvas p-4 shadow-block transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift">
                          <div className="flex items-center gap-2">
                            <span className="inline-block text-[22px] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" aria-hidden="true">{t.icon}</span>
                            <span className="ml-auto rounded-full bg-white px-2.5 py-0.5 text-[13.5px] font-semibold shadow-block">{priceLabel(t)}</span>
                          </div>
                          <p className="mt-2 text-[15px] font-medium leading-snug">{t.title}</p>
                          <div className="mt-2"><Pill tone={categoryTone[t.category]}>{t.useCase}</Pill></div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* BUNDLES */}
      <section id="bundles" className="relative mx-auto max-w-[1160px] scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_380px]">
          <SectionTitle kicker="🎁 Bundle deals" title={<>Bundle up and <Highlight>pay less</Highlight></>} sub="Buy templates together and pay less than the separate prices." />
          <div className="relative">
            <Doodle src="/illustrations/bundles.png" w={900} h={630} className="mx-auto w-full max-w-[380px]" />
            <FloatPill className="-top-2 left-0" delay={0.6} rotate={-5}>Save up to {Math.round(Math.max(...bundles.map((b) => b.discount)) * 100)}%</FloatPill>
          </div>
        </div>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {bundles.map((b, i) => {
            const p = bundlePricing(b);
            const best = i === bundles.length - 1;
            return (
              <StaggerItem key={b.slug}>
                <div className={"relative flex h-full flex-col rounded-[22px] p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 " + (best ? "bg-ink text-white shadow-[6px_6px_0_0_#F2A7BB]" : "bg-white shadow-block hover:shadow-lift")}>
                  {best && <span className="absolute -top-3 right-5 rounded-full bg-[#F8C8D4] px-3 py-1 text-[12px] font-semibold text-ink shadow-block">Best value</span>}
                  <span className="text-[30px]" aria-hidden="true">{b.icon}</span>
                  <h3 className="mt-2 text-[22px] font-bold">{b.name}</h3>
                  <p className={"mt-1 text-[14px] " + (best ? "text-white/75" : "text-ink-soft")}>{b.pitch}</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-[40px] font-bold leading-none">{"$"}<CountUp to={p.price} /></span>
                    <span className={"text-[14px] line-through " + (best ? "text-white/50" : "text-ink-muted")}>{"$" + p.total}</span>
                    <span className="ml-auto rounded-full bg-[#DDF0E2] px-2.5 py-0.5 text-[12.5px] font-semibold text-[#1C6B43]">-{Math.round(b.discount * 100)}%</span>
                  </div>
                  <p className={"mt-2 text-[13px] " + (best ? "text-white/70" : "text-ink-muted")}>
                    {p.items.length} templates · {p.databases} databases · {p.sops} SOPs · best for {b.bestFor.toLowerCase()}
                  </p>
                  <ul className={"mt-4 space-y-1.5 text-[14px] " + (best ? "text-white/90" : "text-ink-soft")}>
                    {p.items.map((t) => (
                      <li key={t.slug}>
                        <Link href={"/templates/" + t.slug} className="hover:underline">✓ {t.icon} {t.title}</Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <BuyButton item={b} price={p.price} tone={best ? "light" : "dark"} label={b.checkoutUrl ? "Buy " + b.name : "Request " + b.name} />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[380px_1fr]">
          <div>
            <SectionTitle kicker="FAQ" title={<>Questions? <Highlight>Answers.</Highlight></>} />
            <Doodle src="/illustrations/faq.png" w={900} h={679} className="mt-6 w-full max-w-[360px]" />
          </div>
          <Stagger as="div" className="space-y-3">
            {faqs.map((f) => (
              <StaggerItem as="div" key={f.q}>
                <details className="group rounded-[18px] bg-white px-5 py-4 shadow-block transition-shadow open:shadow-lift">
                  <summary className="flex cursor-pointer list-none items-center gap-3 text-[16.5px] font-medium [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">{f.q}</span>
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6E3E7] text-[18px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 pt-6 sm:px-6">
        <Reveal y={40} className="mx-auto max-w-[1160px]">
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-white sm:px-14">
            <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <Image src="/logo-white.png" alt="" width={557} height={240} className="mb-6 h-12 w-auto" />
                <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">Start with the free weekly planner</h2>
                <p className="mt-3 max-w-[480px] text-[16.5px] text-white/75">See how a Notion Expert template feels before you spend anything.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/templates/weekly-planner-goals" className="ne-cta inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15.5px] font-medium text-ink transition-transform hover:-translate-y-0.5">
                    Get the free template <span className="ne-cta-arrow" aria-hidden="true">→</span>
                  </Link>
                  <Link href="/templates" className="rounded-full px-6 py-3.5 text-[15.5px] font-medium text-white shadow-[0_0_0_1.5px_rgba(255,255,255,0.5)] transition-colors hover:bg-white/10">
                    Browse all templates
                  </Link>
                </div>
              </div>
              <Doodle src="/illustrations/climb.png" w={900} h={704} invert className="mx-auto w-full max-w-[400px]" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
