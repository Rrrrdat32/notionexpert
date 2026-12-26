import type { ReactNode } from "react";
import { dotClass, toneClass, type Tone } from "@/lib/tones";

export function Pill({ children, tone = "gray", dot = false }: { children: ReactNode; tone?: Tone; dot?: boolean }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-[4px] px-1.5 text-[12.5px] leading-[20px] ${toneClass[tone]}`}
    >
      {dot && <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass[tone]}`} aria-hidden="true" />}
      {children}
    </span>
  );
}
