"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { priceLabel, templates } from "@/data/templates";
import { site } from "@/data/site";
import { IconClose, IconMenu, IconSearch } from "./Icons";

const nav = [
  { href: "/#categories", label: "Categories" },
  { href: "/#featured", label: "Featured Templates" },
  { href: "/#bundles", label: "Bundle Deals" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    if (!search && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearch(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [search, menu]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return templates.filter((t) => t.featured).slice(0, 5);
    return templates.filter((t) => `${t.title} ${t.tagline} ${t.category} ${t.useCase}`.toLowerCase().includes(s)).slice(0, 6);
  }, [q]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur supports-[backdrop-filter]:bg-canvas/75">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 rounded-md py-1 pr-2" aria-label={`${site.name} home`}>
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink text-[11px] font-bold tracking-wide text-white">NE</span>
          <span className="text-[15.5px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="ml-3 hidden items-center gap-0.5 lg:flex">
          <Link href="/templates" className="rounded-md px-2.5 py-1.5 text-[14px] text-ink-soft hover:bg-hover hover:text-ink">
            All Templates
          </Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-md px-2.5 py-1.5 text-[14px] text-ink-soft hover:bg-hover hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13.5px] text-ink-muted shadow-[0_0_0_1px_rgba(55,53,47,0.14)] hover:bg-hover"
            aria-label="Search templates"
          >
            <IconSearch />
            <span className="hidden sm:inline">Search templates</span>
          </button>
          <Link
            href="/templates"
            className="hidden rounded-md bg-ink px-3 py-[7px] text-[13.5px] font-medium text-white hover:bg-[#2B2A26] sm:inline-flex"
          >
            Browse Templates
          </Link>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label="Menu"
            className="rounded-md p-2 text-ink-soft hover:bg-hover lg:hidden"
          >
            {menu ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Mobile" className="border-t border-line bg-canvas px-4 py-2 lg:hidden">
          {[{ href: "/templates", label: "All Templates" }, ...nav].map((n) => (
            <Link key={n.href} href={n.href} className="block rounded-md px-2 py-2.5 text-[15px] hover:bg-hover">
              {n.label}
            </Link>
          ))}
        </nav>
      )}

      <AnimatePresence>
        {search && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/30 px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.15 }}
            onClick={() => setSearch(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search templates"
              className="w-full max-w-[560px] overflow-hidden rounded-[12px] bg-white shadow-pop"
              initial={reduce ? false : { y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <label className="flex items-center gap-2.5 border-b border-line px-4 py-3">
                <IconSearch className="text-ink-muted" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by name, category or use case"
                  aria-label="Search templates"
                  className="w-full bg-transparent text-[15.5px] outline-none placeholder:text-ink-muted"
                />
              </label>
              <ul className="max-h-[50vh] overflow-y-auto p-1.5">
                {results.length === 0 && <li className="px-3 py-4 text-[14px] text-ink-muted">No templates match “{q}”.</li>}
                {results.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/templates/${t.slug}`} className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-hover">
                      <span className="text-[20px]" aria-hidden="true">
                        {t.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14.5px] font-medium">{t.title}</span>
                        <span className="block truncate text-[12.5px] text-ink-muted">{t.category}</span>
                      </span>
                      <span className="text-[13.5px] text-ink-soft">{priceLabel(t)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line px-4 py-2.5 text-[13px]">
                <Link href={`/templates${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`} className="text-accent hover:underline">
                  See all results in the catalog →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
