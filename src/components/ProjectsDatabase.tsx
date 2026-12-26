"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, type ComponentType, type SVGProps } from "react";
import {
  categoryTone,
  models,
  modelTone,
  monetizationTone,
  statuses,
  statusTone,
  types,
  typeTone,
  type Project,
} from "@/data/projects";
import { host } from "@/lib/rich";
import { IconBoard, IconChevronDown, IconExternal, IconGallery, IconSearch, IconTable } from "./Icons";
import { Pill } from "./Pill";

type View = "gallery" | "table" | "board";

const views: { id: View; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { id: "gallery", label: "Gallery", Icon: IconGallery },
  { id: "table", label: "Table", Icon: IconTable },
  { id: "board", label: "Board", Icon: IconBoard },
];

export function ProjectsDatabase({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<View>("gallery");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [model, setModel] = useState("All");
  const [q, setQ] = useState("");
  const reduce = useReducedMotion();
  const query = q.trim().toLowerCase();

  const rows = useMemo(
    () =>
      projects.filter(
        (p) =>
          (type === "All" || p.type === type) &&
          (status === "All" || p.status === status) &&
          (model === "All" || p.model === model) &&
          (query === "" || `${p.name} ${p.domain ?? ""} ${p.tagline} ${p.category}`.toLowerCase().includes(query)),
      ),
    [projects, type, status, model, query],
  );

  const activeFilters = [type, status, model].filter((v) => v !== "All").length + (query ? 1 : 0);
  const reset = () => {
    setType("All");
    setStatus("All");
    setModel("All");
    setQ("");
  };

  const itemMotion = {
    layout: !reduce,
    initial: reduce ? false : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 },
    transition: { duration: reduce ? 0 : 0.18 },
  };

  return (
    <section aria-label="Ofaba Projects database" className="mt-8">
      <div className="flex flex-wrap items-end gap-x-2 gap-y-2 border-b border-line">
        <div role="tablist" aria-label="Database views" className="flex items-center gap-0.5">
          {views.map(({ id, label, Icon }) => {
            const selected = view === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setView(id)}
                className={`relative flex items-center gap-1.5 rounded-t-md px-2 pb-2 pt-1.5 text-[14px] ${
                  selected ? "font-medium text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <Icon />
                {label}
                {selected && (
                  <motion.span
                    layoutId="ne-view-underline"
                    className="absolute inset-x-1 -bottom-px h-[2px] rounded-full bg-ink"
                    transition={{ duration: reduce ? 0 : 0.2 }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <label className="mb-1.5 ml-auto flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-[13.5px] shadow-[0_0_0_1px_rgba(55,53,47,0.09)] focus-within:shadow-[0_0_0_2px_rgba(47,107,216,0.4)] sm:w-[220px]">
          <IconSearch className="shrink-0 text-ink-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search properties"
            aria-label="Search properties"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-muted"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <FilterSelect label="Type" value={type} options={types} onChange={setType} />
        <FilterSelect label="Status" value={status} options={statuses} onChange={setStatus} />
        <FilterSelect label="Model" value={model} options={models} onChange={setModel} />
        {activeFilters > 0 && (
          <button type="button" onClick={reset} className="rounded-md px-1.5 py-1 text-[13px] text-ink-muted hover:bg-hover hover:text-ink">
            Reset
          </button>
        )}
        <span className="ml-auto text-[13px] text-ink-muted" aria-live="polite">
          {rows.length} of {projects.length}
        </span>
      </div>

      <div className="mt-4" role="tabpanel" aria-label={`${view} view`}>
        {rows.length === 0 ? (
          <div className="rounded-[6px] border border-dashed border-ink-faint/70 px-6 py-12 text-center">
            <p className="text-[15px] text-ink-soft">No properties match these filters.</p>
            <button type="button" onClick={reset} className="mt-2 text-[14px] text-accent hover:underline">
              Clear filters
            </button>
          </div>
        ) : view === "gallery" ? (
          <motion.ul layout={!reduce} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {rows.map((p) => (
                <motion.li
                  key={p.slug}
                  {...itemMotion}
                  className="flex flex-col overflow-hidden rounded-[6px] bg-white shadow-block transition-shadow hover:shadow-lift"
                >
                  <GalleryCard p={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : view === "table" ? (
          <div className="ne-scroll overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-[14px]">
              <thead>
                <tr className="text-left text-ink-muted">
                  {["Aa  Name", "◉  Status", "#  Category", "≡  Type", "$  Monetization", "↗  Live URL"].map((h) => (
                    <th key={h} scope="col" className="whitespace-pre border-y border-r border-line px-2.5 py-1.5 font-normal last:border-r-0">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {rows.map((p) => (
                    <motion.tr key={p.slug} {...itemMotion} className="hover:bg-[rgba(55,53,47,0.025)]">
                      <td className="border-b border-r border-line px-2.5 py-1.5">
                        <Link href={`/projects/${p.slug}`} className="flex items-center gap-2 font-medium hover:underline">
                          <span aria-hidden="true">{p.icon}</span>
                          {p.name}
                        </Link>
                      </td>
                      <td className="border-b border-r border-line px-2.5 py-1.5">
                        <Pill tone={statusTone[p.status]} dot>
                          {p.status}
                        </Pill>
                      </td>
                      <td className="border-b border-r border-line px-2.5 py-1.5">
                        <Pill tone={categoryTone[p.category]}>{p.category}</Pill>
                      </td>
                      <td className="border-b border-r border-line px-2.5 py-1.5">
                        <Pill tone={typeTone[p.type]}>{p.type}</Pill>
                      </td>
                      <td className="border-b border-r border-line px-2.5 py-1.5">
                        <Pill tone={monetizationTone[p.monetization]}>{p.monetization}</Pill>
                      </td>
                      <td className="border-b border-line px-2.5 py-1.5">
                        {p.liveUrl ? (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink-soft underline decoration-ink-faint underline-offset-2 hover:text-accent">
                            {host(p.liveUrl)}
                            <IconExternal />
                          </a>
                        ) : (
                          <span className="text-ink-faint">Empty</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ne-scroll flex gap-3 overflow-x-auto pb-2">
            {statuses.map((s) => {
              const col = rows.filter((r) => r.status === s);
              return (
                <div key={s} className="w-[272px] shrink-0 rounded-[6px] bg-[rgba(55,53,47,0.03)] p-2">
                  <div className="mb-2 flex items-center gap-2 px-1 pt-0.5">
                    <Pill tone={statusTone[s]} dot>
                      {s}
                    </Pill>
                    <span className="text-[13px] text-ink-muted">{col.length}</span>
                  </div>
                  <ul className="space-y-2">
                    <AnimatePresence initial={false}>
                      {col.map((p) => (
                        <motion.li key={p.slug} {...itemMotion} className="rounded-[5px] bg-white p-3 shadow-block hover:shadow-lift">
                          <Link href={`/projects/${p.slug}`} className="flex items-center gap-2 text-[14px] font-medium hover:underline">
                            <span aria-hidden="true">{p.icon}</span>
                            <span className="truncate">{p.name}</span>
                          </Link>
                          <p className="mt-0.5 text-[12.5px] text-ink-muted">{p.domain ?? "Domain to be chosen"}</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            <Pill tone={categoryTone[p.category]}>{p.category}</Pill>
                            <Pill tone={modelTone[p.model]}>{p.model}</Pill>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                  {col.length === 0 && <p className="px-1 py-3 text-[13px] text-ink-faint">No pages</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function GalleryCard({ p }: { p: Project }) {
  return (
    <>
      <div className="relative h-[92px] shrink-0" style={{ background: p.cover }}>
        <span className="absolute -bottom-4 left-4 text-[34px] leading-none" aria-hidden="true">
          {p.icon}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-3.5 pt-6">
        <Link href={`/projects/${p.slug}`} className="text-[15px] font-semibold leading-snug hover:underline">
          {p.name}
        </Link>
        <p className="text-[12.5px] text-ink-muted">{p.domain ?? "Domain to be chosen"}</p>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-snug text-ink-soft">{p.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          <Pill tone={statusTone[p.status]} dot>
            {p.status}
          </Pill>
          <Pill tone={categoryTone[p.category]}>{p.category}</Pill>
          <Pill tone={monetizationTone[p.monetization]}>{p.monetization}</Pill>
        </div>
        <div className="mt-auto flex items-center gap-3 border-t border-line pt-3 text-[13px]">
          {p.liveUrl ? (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 items-center gap-1 text-accent hover:underline">
              <span className="truncate">{host(p.liveUrl)}</span>
              <IconExternal className="shrink-0" />
            </a>
          ) : (
            <span className="text-ink-faint">No live URL yet</span>
          )}
          {p.previewUrl && (
            <a href={p.previewUrl} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink">
              Preview
            </a>
          )}
          <Link href={`/projects/${p.slug}`} className="ml-auto shrink-0 text-ink-muted hover:text-ink" aria-label={`Open ${p.name}`}>
            Open →
          </Link>
        </div>
      </div>
    </>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  const on = value !== "All";
  return (
    <label
      className={`relative inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-[3px] text-[13px] ${
        on ? "border-accent/30 bg-accent-soft text-accent-ink" : "border-line text-ink-soft hover:bg-hover"
      }`}
    >
      <span>{label}:</span>
      <span className="font-medium">{value}</span>
      <IconChevronDown width={12} height={12} />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`Filter by ${label.toLowerCase()}`}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        <option value="All">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
