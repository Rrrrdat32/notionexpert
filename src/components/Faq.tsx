import { Stagger, StaggerItem } from "@/components/Motion";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Stagger as="div" className="space-y-3">
      {items.map((f) => (
        <StaggerItem as="div" key={f.q}>
          <details className="group rounded-[18px] bg-white px-5 py-4 shadow-block transition-shadow open:shadow-lift">
            <summary className="flex cursor-pointer list-none items-center gap-3 text-[16.5px] font-medium [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{f.q}</span>
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6E3E7] text-[18px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
