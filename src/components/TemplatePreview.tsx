"use client";

import { useState } from "react";
import { statusLabels, statusTones, type Template } from "@/data/templates";
import { Pill } from "./Pill";
import { Toggle } from "./Interactive";

/**
 * A small, clickable Notion-style window: sidebar pages, a database that
 * switches between Table and Board, and toggle blocks for the SOP pages.
 * Rows cycle their status when clicked. Parents should pass key={template.slug}.
 */
export function TemplatePreview({ t, compact = false }: { t: Template; compact?: boolean }) {
  const [dbi, setDbi] = useState(0);
  const [view, setView] = useState<"table" | "board">("table");
  const [status, setStatus] = useState(() => t.databases.map((d) => d.rows.map((r) => r.status)));

  const db = t.databases[dbi];
  const rows = db.rows.map((r, i) => ({ ...r, status: status[dbi][i], i }));
  const cycle = (i: number) =>
    setStatus((s) => s.map((col, d) => (d === dbi ? col.map((v, j) => (j === i ? (v + 1) % statusLabels.length : v)) : col)));

  return (
    <div className="overflow-hidden rounded-[10px] bg-white shadow-pop" role="group" aria-label={`Interactive preview of ${t.title}`}>
      <div className="flex items-center gap-2 border-b border-line bg-[#FBFBFA] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E3]" />
        </span>
        <span className="ml-2 truncate text-[12.5px] text-ink-muted">
          {t.icon} {t.title} / {db.name}
        </span>
        <span className="ml-auto rounded bg-accent-soft px-1.5 text-[11px] text-accent-ink">Live preview</span>
      </div>

      <div className="flex">
        <nav aria-label="Template pages" className="hidden w-[170px] shrink-0 border-r border-line bg-sidebar p-2 sm:block">
          <p className="px-2 pb-1 pt-1 text-[11px] font-medium text-ink-muted">Databases</p>
          <ul>
            {t.databases.map((d, i) => (
              <li key={d.name}>
                <button
                  type="button"
                  onClick={() => setDbi(i)}
                  aria-current={i === dbi ? "page" : undefined}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] ${
                    i === dbi ? "bg-[rgba(55,53,47,0.08)] font-medium text-ink" : "text-ink-soft hover:bg-hover"
                  }`}
                >
                  <span aria-hidden="true">{d.icon}</span>
                  <span className="truncate">{d.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="px-2 pb-1 pt-3 text-[11px] font-medium text-ink-muted">SOP pages</p>
          <p className="px-2 text-[12.5px] text-ink-soft">📖 {t.sops.length} below</p>
        </nav>

        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="mb-2 flex gap-1 overflow-x-auto sm:hidden" role="tablist" aria-label="Databases">
            {t.databases.map((d, i) => (
              <button
                key={d.name}
                type="button"
                role="tab"
                aria-selected={i === dbi}
                onClick={() => setDbi(i)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[12.5px] ${i === dbi ? "bg-ink text-white" : "bg-hover text-ink-soft"}`}
              >
                {d.icon} {d.name}
              </button>
            ))}
          </div>

          <div className="text-[22px] leading-none" aria-hidden="true">
            {db.icon}
          </div>
          <h3 className="mt-1.5 text-[18px] font-bold tracking-[-0.01em]">{db.name}</h3>
          <p className="mt-0.5 truncate text-[12px] text-ink-muted">{db.props.join(" · ")}</p>

          <div className="mt-2.5 flex items-center gap-1 border-b border-line text-[13px]">
            {(["table", "board"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`-mb-px border-b-2 px-2 pb-1.5 capitalize ${
                  view === v ? "border-ink font-medium text-ink" : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {v}
              </button>
            ))}
            <span className="ml-auto pb-1 text-[11.5px] text-ink-faint">Click a status to change it</span>
          </div>

          {view === "table" ? (
            <table className="mt-1 w-full border-collapse text-[13px]">
              <thead>
                <tr className="text-left text-[12px] text-ink-muted">
                  <th scope="col" className="py-1.5 pr-2 font-normal">
                    Name
                  </th>
                  <th scope="col" className="hidden py-1.5 pr-2 font-normal sm:table-cell">
                    {db.tagLabel}
                  </th>
                  <th scope="col" className="py-1.5 font-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.title} className="border-t border-line">
                    <td className="max-w-[180px] truncate py-1.5 pr-2 font-medium">{r.title}</td>
                    <td className="hidden py-1.5 pr-2 text-ink-soft sm:table-cell">{r.tag}</td>
                    <td className="py-1.5">
                      <button type="button" onClick={() => cycle(r.i)} aria-label={`${r.title}: ${statusLabels[r.status]}. Change status`}>
                        <Pill tone={statusTones[r.status]} dot>
                          {statusLabels[r.status]}
                        </Pill>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {statusLabels.map((label, s) => (
                <div key={label} className="min-w-0 rounded-md bg-[rgba(55,53,47,0.03)] p-1.5">
                  <Pill tone={statusTones[s]} dot>
                    {label}
                  </Pill>
                  <ul className="mt-1.5 space-y-1.5">
                    {rows
                      .filter((r) => r.status === s)
                      .map((r) => (
                        <li key={r.title}>
                          <button
                            type="button"
                            onClick={() => cycle(r.i)}
                            className="w-full rounded bg-white p-1.5 text-left text-[12px] leading-snug shadow-block hover:shadow-lift"
                          >
                            {r.title}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {!compact && (
            <div className="mt-3 border-t border-line pt-2">
              {t.sops.map((s, i) => (
                <Toggle key={s.title} title={`📖 ${s.title}`} defaultOpen={i === 0 && false}>
                  <ol className="list-decimal space-y-0.5 pl-5">
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </Toggle>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
