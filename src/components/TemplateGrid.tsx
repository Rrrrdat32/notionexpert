"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  categoryTone,
  countDatabases,
  countSops,
  countViews,
  priceLabel,
  tierOf,
  type Template,
} from "@/data/templates";
import { BuyButton } from "./BuyButton";
import { IconClose } from "./Icons";
import { Stagger, StaggerItem } from "./Motion";
import { Pill } from "./Pill";
import { TemplatePreview } from "./TemplatePreview";

export function Includes({ t }: { t: Template }) {
  return (
    <span>
      {countDatabases(t)} databases · {countViews(t)} views · {countSops(t)} SOPs
    </span>
  );
}

export function Thumb({ t }: { t: Template }) {
  return (
    <div className="relative h-[140px] overflow-hidden border-b-[1.5px] border-ink" style={{ backgroundColor: "#F6E3E7", backgroundImage: "radial-gradient(rgba(14,14,14,0.1) 1px, transparent 1px)", backgroundSize: "14px 14px" }} aria-hidden="true">
      <div className="absolute inset-x-6 bottom-0 top-5 rounded-t-[12px] bg-white/95 p-3 shadow-block transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-1deg]">
        <div className="flex items-center gap-2">
          <span className="text-[20px] leading-none">{t.icon}</span>
          <span className="h-2 w-24 rounded bg-[rgba(55,53,47,0.18)]" />
        </div>
        <div className="mt-3 space-y-1.5">
          {t.databases[0].rows.slice(0, 3).map((r, i) => (
            <div key={r.title} className="flex items-center gap-2">
              <span className="h-1.5 rounded bg-[rgba(55,53,47,0.12)]" style={{ width: `${62 - i * 11}%` }} />
              <span className={`ml-auto h-3 w-9 rounded-[3px] ${["bg-[#E9E9E7]", "bg-[#D3E5EF]", "bg-[#DBEDDB]"][r.status]}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TemplateCard({ t, onPreview }: { t: Template; onPreview: (t: Template) => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-block transition-[box-shadow,transform] duration-200 hover:-translate-x-[2px] hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/templates/${t.slug}`} tabIndex={-1} aria-hidden="true">
        <Thumb t={t} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <Pill tone={categoryTone[t.category]}>{t.category}</Pill>
          <span className="text-[12px] text-ink-muted">{t.difficulty}</span>
          <span className={`ml-auto text-[15px] font-semibold ${t.price === 0 ? "text-[#1C7C4D]" : ""}`}>{priceLabel(t)}</span>
        </div>
        <h3 className="mt-2.5 text-[16.5px] font-semibold leading-snug tracking-[-0.005em]">
          <Link href={`/templates/${t.slug}`} className="hover:underline">
            {t.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-ink-soft">{t.tagline}</p>
        <p className="mt-2.5 text-[12.5px] text-ink-muted">
          <Includes t={t} />
        </p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => onPreview(t)}
            className="rounded-full px-3.5 py-[7px] text-[13.5px] font-medium text-ink shadow-[0_0_0_1.5px_#0E0E0E] transition-colors hover:bg-[#F6E3E7]"
          >
            Live preview
          </button>
          <Link href={`/templates/${t.slug}`} className="rounded-md px-2 py-[7px] text-[13.5px] text-accent hover:underline">
            Details →
          </Link>
          <span className="ml-auto text-[11.5px] text-ink-faint">{tierOf(t)}</span>
        </div>
      </div>
    </article>
  );
}

export function TemplateGrid({ templates, cols = "sm:grid-cols-2 xl:grid-cols-3" }: { templates: Template[]; cols?: string }) {
  const [open, setOpen] = useState<Template | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <Stagger className={`grid gap-5 ${cols}`}>
        {templates.map((t) => (
          <StaggerItem key={t.slug}>
            <TemplateCard t={t} onPreview={setOpen} />
          </StaggerItem>
        ))}
      </Stagger>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[80] bg-black/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
              onClick={() => setOpen(null)}
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={`Preview of ${open.title}`}
              className="ne-scroll fixed inset-y-0 right-0 z-[90] w-full max-w-[640px] overflow-y-auto bg-canvas shadow-pop"
              initial={reduce ? { opacity: 0 } : { x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: 60, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-line bg-canvas/95 px-4 py-2.5 backdrop-blur">
                <span className="text-[13px] text-ink-muted">Preview</span>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setOpen(null)}
                  aria-label="Close preview"
                  className="ml-auto rounded-md p-1.5 text-ink-soft hover:bg-hover"
                >
                  <IconClose />
                </button>
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="text-[38px] leading-none" aria-hidden="true">
                    {open.icon}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[22px] font-bold leading-tight tracking-[-0.01em]">{open.title}</h2>
                    <p className="mt-1 text-[14.5px] text-ink-soft">{open.tagline}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
                  <Pill tone={categoryTone[open.category]}>{open.category}</Pill>
                  <span>{open.difficulty}</span>
                  <span>·</span>
                  <Includes t={open} />
                </div>
                <div className="mt-5">
                  <TemplatePreview key={open.slug} t={open} />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <BuyButton item={open} price={open.price} large />
                  <Link href={`/templates/${open.slug}`} className="text-[14.5px] text-accent hover:underline" onClick={() => setOpen(null)}>
                    Full breakdown →
                  </Link>
                  <span className="ml-auto text-[20px] font-bold">{priceLabel(open)}</span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
