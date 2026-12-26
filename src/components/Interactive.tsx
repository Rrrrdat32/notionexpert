"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";
import { rich } from "@/lib/rich";

export function Toggle({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const id = useId();
  return (
    <div className="my-0.5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start gap-1 rounded-[4px] py-[3px] pr-2 text-left text-[16px] leading-[1.6] hover:bg-hover"
      >
        <span className="grid h-[25px] w-6 shrink-0 place-items-center text-ink-soft">
          <svg
            viewBox="0 0 16 16"
            width="11"
            height="11"
            fill="currentColor"
            aria-hidden="true"
            className={`transition-transform duration-150 ${open ? "rotate-90" : ""}`}
          >
            <path d="M5 2.5 12 8l-7 5.5z" />
          </svg>
        </span>
        <span className="font-medium">{title}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="content"
            initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-2 pl-[28px] text-[15px] leading-[1.65] text-ink-soft">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function TodoList({ items }: { items: { text: string; done?: boolean }[] }) {
  const [checked, setChecked] = useState(() => items.map((i) => Boolean(i.done)));
  return (
    <ul className="my-2">
      {items.map((item, i) => (
        <li key={item.text}>
          <label className="group flex cursor-pointer items-start gap-2.5 rounded-[4px] py-[3px] pr-2 text-[16px] leading-[1.6]">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={checked[i]}
              onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
            />
            <span
              aria-hidden="true"
              className={`mt-[5px] grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50 ${
                checked[i] ? "border-accent bg-accent text-white" : "border-ink-soft/60 bg-white group-hover:bg-hover"
              }`}
            >
              {checked[i] && (
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              )}
            </span>
            <span className={checked[i] ? "text-ink-muted line-through decoration-ink-faint" : ""}>{rich(item.text)}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
