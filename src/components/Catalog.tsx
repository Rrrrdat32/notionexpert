"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, difficulties, formats, templates, useCases, type Template } from "@/data/templates";
import { IconChevronsLeft, IconSearch } from "./Icons";
import { TemplateGrid } from "./TemplateGrid";

type Facets = { category: string[]; useCase: string[]; price: string[]; difficulty: string[]; format: string[] };
const empty: Facets = { category: [], useCase: [], price: [], difficulty: [], format: [] };
const sorts = ["Featured first", "Price: low to high", "Price: high to low", "Name A to Z"] as const;

function matches(t: Template, f: Facets, q: string) {
  const text = `${t.title} ${t.tagline} ${t.category} ${t.useCase} ${t.databases.map((d) => d.name).join(" ")}`.toLowerCase();
  return (
    (q === "" || text.includes(q)) &&
    (f.category.length === 0 || f.category.includes(t.category)) &&
    (f.useCase.length === 0 || f.useCase.includes(t.useCase)) &&
    (f.price.length === 0 || f.price.includes(t.price === 0 ? "Free" : "Paid")) &&
    (f.difficulty.length === 0 || f.difficulty.includes(t.difficulty)) &&
    (f.format.length === 0 || t.formats.some((x) => f.format.includes(x)))
  );
}

export function Catalog() {
  const [f, setF] = useState<Facets>(empty);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<(typeof sorts)[number]>("Featured first");
  const [panel, setPanel] = useState(true);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const cat = p.get("category");
    setQ(p.get("q") ?? "");
    if (cat && (categories as readonly string[]).includes(cat)) setF({ ...empty, category: [cat] });
    if (window.innerWidth < 1024) setPanel(false);
  }, []);

  const toggle = (key: keyof Facets, value: string) =>
    setF((s) => ({ ...s, [key]: s[key].includes(value) ? s[key].filter((v) => v !== value) : [...s[key], value] }));

  const query = q.trim().toLowerCase();
  const list = useMemo(() => {
    const out = templates.filter((t) => matches(t, f, query));
    const by: Record<(typeof sorts)[number], (a: Template, b: Template) => number> = {
      "Featured first": (a, b) => Number(b.featured) - Number(a.featured),
      "Price: low to high": (a, b) => a.price - b.price,
      "Price: high to low": (a, b) => b.price - a.price,
      "Name A to Z": (a, b) => a.title.localeCompare(b.title),
    };
    return out.sort(by[sort]);
  }, [f, query, sort]);

  const count = (key: keyof Facets, value: string) => templates.filter((t) => matches(t, { ...f, [key]: [value] }, query)).length;
  const active = Object.values(f).reduce((n, a) => n + a.length, 0) + (query ? 1 : 0);
  const reset = () => {
    setF(empty);
    setQ("");
  };

  const groups: { key: keyof Facets; title: string; options: readonly string[] }[] = [
    { key: "category", title: "Category", options: categories },
    { key: "useCase", title: "Use case", options: useCases },
    { key: "price", title: "Price", options: ["Free", "Paid"] },
    { key: "difficulty", title: "Difficulty", options: difficulties },
    { key: "format", title: "Format", options: formats },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPanel((p) => !p)}
          aria-expanded={panel}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[14px] shadow-[0_0_0_1px_rgba(55,53,47,0.16)] hover:bg-hover"
        >
          <IconChevronsLeft className={`transition-transform ${panel ? "" : "rotate-180"}`} />
          Filters{active > 0 && <span className="rounded-full bg-ink px-1.5 text-[11px] text-white">{active}</span>}
        </button>
        <label className="flex min-w-[180px] flex-1 items-center gap-2 rounded-md bg-white px-2.5 py-1.5 text-[14px] shadow-[0_0_0_1px_rgba(55,53,47,0.16)] focus-within:shadow-[0_0_0_2px_rgba(47,107,216,0.4)] sm:max-w-[360px]">
          <IconSearch className="shrink-0 text-ink-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search templates"
            aria-label="Search templates"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-ink-muted"
          />
        </label>
        <label className="ml-auto flex items-center gap-2 text-[13.5px] text-ink-muted">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as (typeof sorts)[number])}
            className="rounded-md bg-white px-2 py-1.5 text-[13.5px] text-ink shadow-[0_0_0_1px_rgba(55,53,47,0.16)]"
          >
            {sorts.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-start">
        {panel && (
          <aside aria-label="Filters" className="w-full shrink-0 rounded-[10px] bg-white p-4 shadow-block lg:sticky lg:top-[72px] lg:w-[240px]">
            {groups.map((g) => (
              <fieldset key={g.key} className="mb-4 last:mb-0">
                <legend className="mb-1.5 text-[12px] font-medium uppercase tracking-wide text-ink-muted">{g.title}</legend>
                <div className="space-y-0.5">
                  {g.options.map((o) => {
                    const n = count(g.key, o);
                    const on = f[g.key].includes(o);
                    return (
                      <label
                        key={o}
                        className={`flex cursor-pointer items-center gap-2 rounded px-1 py-[3px] text-[14px] hover:bg-hover ${n === 0 && !on ? "text-ink-faint" : ""}`}
                      >
                        <input type="checkbox" checked={on} onChange={() => toggle(g.key, o)} className="h-3.5 w-3.5 accent-[#2F6BD8]" />
                        <span className="flex-1">{o}</span>
                        <span className="text-[12px] text-ink-muted">{n}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            {active > 0 && (
              <button type="button" onClick={reset} className="mt-1 text-[13.5px] text-accent hover:underline">
                Clear all filters
              </button>
            )}
          </aside>
        )}

        <div className="min-w-0 flex-1">
          <p className="mb-3 text-[13.5px] text-ink-muted" aria-live="polite">
            {list.length} of {templates.length} templates
          </p>
          {list.length === 0 ? (
            <div className="rounded-[10px] border border-dashed border-ink-faint/70 px-6 py-14 text-center">
              <p className="text-[15px] text-ink-soft">No templates match these filters.</p>
              <button type="button" onClick={reset} className="mt-2 text-[14px] text-accent hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <TemplateGrid templates={list} cols={panel ? "sm:grid-cols-2 2xl:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-3"} />
          )}
        </div>
      </div>
    </div>
  );
}
