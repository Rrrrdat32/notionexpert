"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { projects } from "@/data/projects";
import { systems } from "@/data/systems";
import { site } from "@/data/site";
import { IconChevronRight, IconChevronsLeft, IconClose, IconCopy, IconMenu, IconSearch, IconStar } from "./Icons";

type NavItem = { href: string; label: string; icon: string };
type Section = { id: string; title: string; items: NavItem[] };
type Crumb = NavItem;

const legalItems: NavItem[] = [
  { href: "/disclosure", label: "Affiliate & Portfolio Disclosure", icon: "📎" },
  { href: "/privacy", label: "Privacy", icon: "🔒" },
  { href: "/terms", label: "Terms", icon: "📜" },
];

const systemItem = (slug: string): NavItem[] => {
  const s = systems.find((x) => x.slug === slug);
  return s ? [{ href: `/systems/${s.slug}`, label: s.title, icon: s.icon }] : [];
};

const sections: Section[] = [
  {
    id: "favorites",
    title: "Favorites",
    items: [
      { href: "/", label: "Ofaba Projects", icon: "🗂️" },
      { href: "/templates", label: "System Templates", icon: "🧩" },
      ...systemItem("launch-indexing-tracker"),
    ],
  },
  {
    id: "properties",
    title: "Ofaba Properties",
    items: projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.domain ?? p.name, icon: p.icon })),
  },
  {
    id: "systems",
    title: "System Templates",
    items: systems.map((s) => ({ href: `/systems/${s.slug}`, label: s.title, icon: s.icon })),
  },
  {
    id: "sop",
    title: "SOP Docs",
    items: [...systemItem("affiliate-catalog-sop"), ...systemItem("sitestripe-link-qa"), ...legalItems],
  },
];

function crumbsFor(path: string): Crumb[] {
  const home: Crumb = { href: "/", label: "Ofaba Projects", icon: "🗂️" };
  const templates: Crumb = { href: "/templates", label: "System Templates", icon: "🧩" };
  if (path.startsWith("/projects/")) {
    const p = projects.find((x) => `/projects/${x.slug}` === path);
    return p ? [home, { href: path, label: p.name, icon: p.icon }] : [home];
  }
  if (path === "/templates") return [templates];
  if (path.startsWith("/systems/")) {
    const s = systems.find((x) => `/systems/${x.slug}` === path);
    return s ? [templates, { href: path, label: s.title, icon: s.icon }] : [templates];
  }
  const doc = legalItems.find((l) => l.href === path);
  if (doc) return [{ href: "/disclosure", label: "SOP Docs", icon: "📁" }, doc];
  return [home];
}

export function Workspace({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (window.localStorage.getItem("ne:sidebar") === "closed") setOpen(false);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const toggleSidebar = () =>
    setOpen((o) => {
      const next = !o;
      window.localStorage.setItem("ne:sidebar", next ? "open" : "closed");
      return next;
    });

  const crumbs = crumbsFor(pathname);

  return (
    <div className="flex min-h-screen">
      <motion.aside
        initial={false}
        animate={{ width: open ? 252 : 0 }}
        transition={{ duration: reduce ? 0 : 0.22, ease: [0.2, 0.7, 0.2, 1] }}
        className="sticky top-0 hidden h-screen shrink-0 overflow-hidden border-r border-line bg-sidebar md:block"
        inert={!open}
      >
        <div className="h-full w-[252px]">
          <SidebarContent pathname={pathname} onCollapse={toggleSidebar} collapseLabel="Collapse sidebar" />
        </div>
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-40 bg-black/20 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Workspace navigation"
              className="fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] border-r border-line bg-sidebar shadow-pop md:hidden"
              initial={reduce ? { opacity: 0 } : { x: -290 }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: -290 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <SidebarContent pathname={pathname} onCollapse={() => setMobileOpen(false)} collapseLabel="Close navigation" />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          crumbs={crumbs}
          sidebarOpen={open}
          onOpenSidebar={toggleSidebar}
          onOpenMobile={() => setMobileOpen(true)}
          onToast={setToast}
        />
        <main id="content" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-line px-5 py-6 text-[12.5px] text-ink-muted sm:px-10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              {site.name} · a workspace of the{" "}
              <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-faint underline-offset-2 hover:text-ink">
                Ofaba
              </a>{" "}
              portfolio
            </span>
            <nav aria-label="Legal" className="flex gap-3 sm:ml-auto">
              {legalItems.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-ink">
                  {l.href === "/disclosure" ? "Disclosure" : l.label}
                </Link>
              ))}
            </nav>
            <span className="basis-full text-ink-faint">Independent showcase. Not affiliated with Notion Labs, Inc.</span>
          </div>
        </footer>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              role="status"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
              className="rounded-md bg-ink px-3.5 py-2 text-[13.5px] text-white shadow-pop"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SidebarContent({ pathname, onCollapse, collapseLabel }: { pathname: string; onCollapse: () => void; collapseLabel: string }) {
  const [q, setQ] = useState("");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const query = q.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      sections
        .map((s) => ({ ...s, items: s.items.filter((i) => i.label.toLowerCase().includes(query)) }))
        .filter((s) => s.items.length > 0),
    [query],
  );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1 px-2.5 pb-2 pt-3">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-1.5 py-1 hover:bg-hover">
          <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[6px] bg-ink text-[10.5px] font-bold tracking-wide text-white">
            NE
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[14px] font-semibold">{site.name}</span>
            <span className="block truncate text-[11.5px] text-ink-muted">Ofaba workspace</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={onCollapse}
          aria-label={collapseLabel}
          title={collapseLabel}
          className="rounded-md p-1.5 text-ink-muted hover:bg-hover hover:text-ink"
        >
          <IconChevronsLeft />
        </button>
      </div>

      <div className="px-2.5 pb-1">
        <label className="flex items-center gap-2 rounded-md bg-white px-2 py-1.5 text-[13.5px] shadow-[0_0_0_1px_rgba(55,53,47,0.09)] focus-within:shadow-[0_0_0_2px_rgba(47,107,216,0.4)]">
          <IconSearch className="shrink-0 text-ink-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pages"
            aria-label="Search pages"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-muted"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="rounded p-0.5 text-ink-muted hover:bg-hover">
              <IconClose width={12} height={12} />
            </button>
          )}
        </label>
      </div>

      <nav className="ne-scroll flex-1 overflow-y-auto px-2 pb-4" aria-label="Workspace">
        {filtered.length === 0 && <p className="px-3 py-3 text-[13px] text-ink-muted">No pages match “{q}”.</p>}
        {filtered.map((s) => {
          const isClosed = Boolean(closed[s.id]) && !query;
          return (
            <div key={s.id} className="mt-3">
              <button
                type="button"
                onClick={() => setClosed((c) => ({ ...c, [s.id]: !c[s.id] }))}
                aria-expanded={!isClosed}
                className="flex w-full items-center gap-1 rounded-md px-2 py-1 text-left text-[12px] font-medium text-ink-muted hover:bg-hover hover:text-ink-soft"
              >
                <span>{s.title}</span>
                {query && <span className="text-ink-faint">· {s.items.length}</span>}
                <IconChevronRight width={12} height={12} className={`ml-auto transition-transform ${isClosed ? "" : "rotate-90"}`} />
              </button>
              {!isClosed && (
                <ul className="mt-0.5">
                  {s.items.map((i) => {
                    const active = pathname === i.href;
                    return (
                      <li key={`${s.id}${i.href}`}>
                        <Link
                          href={i.href}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-2 rounded-md px-2 py-[5px] text-[14px] ${
                            active ? "bg-[rgba(55,53,47,0.08)] font-medium text-ink" : "text-ink-soft hover:bg-hover hover:text-ink"
                          }`}
                        >
                          <span className="w-5 shrink-0 text-center text-[15px] leading-none" aria-hidden="true">
                            {i.icon}
                          </span>
                          <span className="truncate">{i.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-line px-4 py-3 text-[12px] text-ink-muted">
        Part of the{" "}
        <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-faint underline-offset-2 hover:text-ink">
          Ofaba
        </a>{" "}
        portfolio
      </div>
    </div>
  );
}

function Topbar({
  crumbs,
  sidebarOpen,
  onOpenSidebar,
  onOpenMobile,
  onToast,
}: {
  crumbs: Crumb[];
  sidebarOpen: boolean;
  onOpenSidebar: () => void;
  onOpenMobile: () => void;
  onToast: (msg: string) => void;
}) {
  const [starred, setStarred] = useState(false);
  const current = crumbs[crumbs.length - 1];

  useEffect(() => {
    setStarred(false);
  }, [current.href]);

  const copy = async (text: string, ok: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onToast(ok);
    } catch {
      onToast("Copy the link from the address bar to share");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-11 items-center gap-1 bg-canvas/90 px-2.5 backdrop-blur supports-[backdrop-filter]:bg-canvas/75">
      <button type="button" onClick={onOpenMobile} aria-label="Open navigation" className="rounded-md p-1.5 text-ink-soft hover:bg-hover md:hidden">
        <IconMenu />
      </button>
      {!sidebarOpen && (
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          title="Open sidebar"
          className="hidden rounded-md p-1.5 text-ink-soft hover:bg-hover md:inline-flex"
        >
          <IconMenu />
        </button>
      )}

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center text-[14px]">
          {crumbs.map((c, i) => (
            <li key={`${i}${c.href}`} className={`flex items-center ${i === crumbs.length - 1 ? "min-w-0" : "hidden shrink-0 sm:flex"}`}>
              {i > 0 && <span className="px-0.5 text-ink-faint">/</span>}
              <Link
                href={c.href}
                aria-current={i === crumbs.length - 1 ? "page" : undefined}
                className="flex min-w-0 items-center gap-1.5 rounded-md px-1.5 py-0.5 text-ink hover:bg-hover"
              >
                <span aria-hidden="true" className="text-[14px]">
                  {c.icon}
                </span>
                <span className="truncate">{c.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <span className="hidden whitespace-nowrap pr-1 text-[13px] text-ink-muted lg:inline">Edited Dec 26</span>
      <button
        type="button"
        onClick={() => copy(window.location.href, "Link copied to clipboard")}
        className="rounded-md px-2 py-1 text-[14px] text-ink hover:bg-hover"
      >
        Share
      </button>
      <button
        type="button"
        onClick={() => copy(`[${current.label}](${window.location.href})`, "Page reference copied as Markdown")}
        aria-label="Duplicate page reference"
        title="Duplicate page reference"
        className="rounded-md p-1.5 text-ink-soft hover:bg-hover"
      >
        <IconCopy />
      </button>
      <button
        type="button"
        onClick={() => {
          setStarred((s) => !s);
          onToast(starred ? "Removed from Favorites" : "Added to Favorites");
        }}
        aria-pressed={starred}
        aria-label="Favorite"
        title="Favorite"
        className={`rounded-md p-1.5 hover:bg-hover ${starred ? "text-[#CB912F]" : "text-ink-soft"}`}
      >
        <IconStar filled={starred} />
      </button>
    </header>
  );
}
