import type { ReactNode } from "react";
import Link from "next/link";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Faq } from "@/components/Faq";
import { Arrow, CountUp, Doodle, FloatPill, Highlight, Marquee, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { SoonCta } from "@/components/SoonCta";
import { collections, launch, launchFaqs } from "@/data/launch";
import { site } from "@/data/site";
import { JsonLd, faqSchema } from "@/lib/schema";

const perks = [
  { n: "01", icon: "👀", title: "A live preview of every template", body: "Click through every database, view and SOP page before you pay. What you see is what you get." },
  { n: "02", icon: "📥", title: "One click into your own Notion", body: "Duplicate the whole workspace into your account. The free Notion plan will work too." },
  { n: "03", icon: "💸", title: "One-time price, no subscription", body: "Pay once and keep your copy. At least one template will be free to try first." },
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

function SoonCard() {
  return (
    <div className="rounded-[22px] bg-white p-2 shadow-pop sm:p-3">
      <div className="mb-2 flex items-center gap-1.5 px-2 pt-1">
        <span className="h-3 w-3 rounded-full bg-[#F2A7BB]" />
        <span className="h-3 w-3 rounded-full bg-[#F5D98B]" />
        <span className="h-3 w-3 rounded-full bg-[#A8D8B9]" />
        <span className="ml-3 truncate text-[12.5px] text-ink-muted">🎓 notionexpert.com · launching soon</span>
      </div>
      <div className="grid gap-3 rounded-[16px] bg-canvas p-4 sm:grid-cols-[200px_1fr] sm:p-6">
        <div className="hidden space-y-2 sm:block" aria-hidden="true">
          {collections.slice(0, 6).map((c) => (
            <div key={c.slug} className="flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5 text-[13px] text-ink-soft shadow-block">
              <span>{c.icon}</span> {c.name}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-ink/30 bg-white px-6 py-10 text-center">
          <span className="text-[44px]" aria-hidden="true">🚧</span>
          <p className="mt-3 font-serif text-[28px] font-bold leading-tight sm:text-[34px]">Templates are coming soon</p>
          <p className="mt-2 max-w-[380px] text-[14.5px] leading-relaxed text-ink-soft">
            We are putting the finishing touches on the first collections. Each one will open here with a live preview.
          </p>
          <div className="mt-5 h-2.5 w-full max-w-[320px] overflow-hidden rounded-full bg-[#F6E3E7]">
            <div className="h-full w-[78%] rounded-full bg-[linear-gradient(90deg,#F2A7BB,#C9A8F0,#9CC2FF)]" />
          </div>
          <p className="mt-2 text-[12.5px] text-ink-muted">Building the store · almost there</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(launchFaqs, site.url + "/")} />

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
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E5484D]" aria-hidden="true" /> {launch.status} · built by a Notion expert
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] min-[400px]:text-[42px] sm:text-[64px] lg:text-[76px]">
              Notion templates are{" "}
              <Highlight>
                coming soon<span aria-hidden="true" className="hidden sm:inline"> ✨</span>
              </Highlight>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-[620px] text-[17.5px] leading-relaxed text-ink-soft sm:text-[19px]">
              Content calendars, SEO planners, client portals, launch trackers and planners, each with a live preview and a one-click duplicate into your own Notion. The store opens soon.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={launch.contactUrl} target="_blank" rel="noopener noreferrer" className="ne-cta inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[16px] font-medium text-white shadow-[4px_4px_0_0_#F2A7BB] transition-transform hover:-translate-y-0.5">
                Get notified at launch <span className="ne-cta-arrow" aria-hidden="true">→</span>
              </a>
              <Link href="/#collections" className="inline-flex rounded-full bg-white px-7 py-3.5 text-[16px] font-medium shadow-block transition-transform hover:-translate-y-0.5">
                See what is coming
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-16 max-w-[980px]">
          <FloatPill className="-left-2 -top-8 hidden sm:block lg:-left-16" delay={0.9} rotate={-6}>
            🚀 Launching soon
          </FloatPill>
          <Arrow dir="down" className="absolute -left-1 top-0 hidden h-16 w-20 sm:block lg:-left-10" delay={1.1} />
          <FloatPill className="-right-2 -top-10 hidden sm:block lg:-right-14" delay={1.2} rotate={5}>
            💸 One-time price
          </FloatPill>
          <FloatPill className="-bottom-5 right-8 hidden md:block" delay={1.5} rotate={-3}>
            📥 Duplicate in 1 click
          </FloatPill>
          <Reveal delay={0.4} y={40}>
            <SoonCard />
          </Reveal>
        </div>
      </section>

      {/* TICKER */}
      <section aria-label="Template collections coming soon" className="border-y-[1.5px] border-ink bg-[#F6E3E7]/70">
        <Marquee items={collections.map((c) => (
          <>
            <span aria-hidden="true">{c.icon}</span> {c.name} · coming soon
          </>
        ))} />
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="relative mx-auto max-w-[1160px] scroll-mt-24 px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle kicker="🧩 Collections" title={<>What is <Highlight>coming soon</Highlight></>} sub="The first templates are grouped by the job they do. Open a collection to see what it will include." />
          <Reveal delay={0.2}>
            <Link href="/notion-templates" className="ne-cta inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[14.5px] font-medium shadow-block transition-transform hover:-translate-y-0.5">
              All collections <span className="ne-cta-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-10">
          <CollectionGrid />
        </div>
      </section>

      {/* WHAT YOU WILL GET */}
      <section id="launch" className="relative mx-auto max-w-[1160px] scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionTitle kicker="At launch" title={<>Every template will <Highlight>just work</Highlight></>} />
            <Stagger className="mt-8 space-y-4">
              {perks.map((s) => (
                <StaggerItem key={s.n}>
                  <div className="group flex gap-4 rounded-[18px] bg-white p-5 shadow-block transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F6E3E7] text-[22px] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true">{s.icon}</span>
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.1em] text-ink-muted">PROMISE {s.n}</p>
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
                  { n: collections.length, l: "collections" },
                  { n: 1, l: "free starter" },
                  { n: 0, l: "subscriptions" },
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

      {/* FAQ */}
      <section id="faq" className="relative scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[380px_1fr]">
          <div>
            <SectionTitle kicker="FAQ" title={<>Questions? <Highlight>Answers.</Highlight></>} />
            <Doodle src="/illustrations/faq.png" w={900} h={679} className="mt-6 w-full max-w-[360px]" />
          </div>
          <Faq items={launchFaqs} />
        </div>
      </section>

      <SoonCta />
    </>
  );
}
