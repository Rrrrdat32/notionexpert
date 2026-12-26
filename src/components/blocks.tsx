import type { ReactNode } from "react";
import type { Block } from "@/data/blocks";
import { rich } from "@/lib/rich";
import { FadeIn } from "./FadeIn";
import { TodoList, Toggle } from "./Interactive";

export function Container({ children, wide = false, className = "" }: { children: ReactNode; wide?: boolean; className?: string }) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-10 lg:px-16 ${wide ? "max-w-[1200px]" : "max-w-[920px]"} ${className}`}>
      {children}
    </div>
  );
}

export function PageHeader({
  icon,
  title,
  description,
  cover,
  wide = false,
  children,
}: {
  icon: string;
  title: string;
  description?: string;
  cover: string;
  wide?: boolean;
  children?: ReactNode;
}) {
  return (
    <header>
      <div className="relative h-[140px] w-full overflow-hidden md:h-[190px]" style={{ background: cover }} aria-hidden="true">
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="ne-cover-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="rgba(55,53,47,0.13)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ne-cover-dots)" />
        </svg>
      </div>
      <Container wide={wide}>
        <div className="-mt-9 select-none text-[60px] leading-none md:-mt-11 md:text-[72px]" aria-hidden="true">
          {icon}
        </div>
        <FadeIn>
          <h1 className="mt-4 text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">{title}</h1>
          {description && <p className="mt-2 max-w-[720px] text-[16px] leading-relaxed text-ink-soft">{description}</p>}
        </FadeIn>
        {children && <div className="mt-5 border-b border-line pb-4">{children}</div>}
      </Container>
    </header>
  );
}

export function PropertyList({ children }: { children: ReactNode }) {
  return <dl className="text-[14px]">{children}</dl>;
}

export function PropertyRow({ icon, label, children }: { icon: string; label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[34px] items-start gap-2 rounded-[4px] py-[3px]">
      <dt className="flex w-[130px] shrink-0 items-center gap-2 py-1 text-ink-muted sm:w-[170px]">
        <span aria-hidden="true" className="w-4 text-center text-[13px]">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-1 text-ink">{children}</dd>
    </div>
  );
}

const calloutTone = {
  gray: "bg-[#F1F1EF]",
  accent: "bg-accent-soft",
  yellow: "bg-[#FBF3DB]",
};

export function Callout({ icon, tone = "gray", children }: { icon: string; tone?: keyof typeof calloutTone; children: ReactNode }) {
  return (
    <div className={`my-3 flex gap-3 rounded-[4px] px-4 py-3.5 text-[15.5px] leading-[1.6] ${calloutTone[tone]}`}>
      <span aria-hidden="true" className="text-[20px] leading-[1.3]">
        {icon}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 mt-10 text-[22px] font-semibold tracking-[-0.01em]">{children}</h2>;
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-ink">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className="mb-1 mt-9 text-[24px] font-semibold leading-tight tracking-[-0.01em]">
                {rich(b.text)}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mb-1 mt-6 text-[19px] font-semibold">
                {rich(b.text)}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="my-1.5 text-[16px] leading-[1.7]">
                {rich(b.text)}
              </p>
            );
          case "callout":
            return (
              <Callout key={i} icon={b.icon} tone={b.tone}>
                {rich(b.text)}
              </Callout>
            );
          case "bullets":
            return (
              <ul key={i} className="my-2 list-disc space-y-1 pl-6 text-[16px] leading-[1.65] marker:text-ink-soft">
                {b.items.map((t) => (
                  <li key={t} className="pl-1">
                    {rich(t)}
                  </li>
                ))}
              </ul>
            );
          case "numbered":
            return (
              <ol key={i} className="my-2 list-decimal space-y-1 pl-6 text-[16px] leading-[1.65] marker:text-ink-soft">
                {b.items.map((t) => (
                  <li key={t} className="pl-1">
                    {rich(t)}
                  </li>
                ))}
              </ol>
            );
          case "todo":
            return <TodoList key={i} items={b.items} />;
          case "toggle":
            return (
              <Toggle key={i} title={b.title}>
                <ul className="list-disc space-y-1 pl-5 marker:text-ink-faint">
                  {b.items.map((t) => (
                    <li key={t}>{rich(t)}</li>
                  ))}
                </ul>
              </Toggle>
            );
          case "table":
            return (
              <div key={i} className="ne-scroll my-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-[14px]">
                  <thead>
                    <tr>
                      {b.columns.map((c) => (
                        <th
                          key={c}
                          scope="col"
                          className="border-y border-r border-line px-3 py-2 text-left font-normal text-ink-muted last:border-r-0"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r.join("|")} className="hover:bg-[rgba(55,53,47,0.025)]">
                        {r.map((cell, j) => (
                          <td
                            key={j}
                            className={`border-b border-r border-line px-3 py-2 align-top leading-snug last:border-r-0 ${
                              j === 0 ? "font-medium text-ink" : "text-ink-soft"
                            }`}
                          >
                            {rich(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "quote":
            return (
              <blockquote key={i} className="my-4 border-l-[3px] border-ink pl-4 text-[18px] leading-relaxed">
                {rich(b.text)}
              </blockquote>
            );
          case "divider":
            return <hr key={i} className="my-6 border-line" />;
          default:
            return null;
        }
      })}
    </div>
  );
}
