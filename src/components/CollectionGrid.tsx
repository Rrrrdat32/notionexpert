import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/Motion";
import { collections } from "@/data/launch";

const tones = ["#F6E3E7", "#E6D3F2", "#DCEBFF", "#DDF0E2", "#FFF1C9", "#FBE2D0", "#E3F1F4", "#F2E8D8"];

/** The template collections that are coming soon. No template names or prices. */
export function CollectionGrid({ exclude }: { exclude?: string }) {
  const list = collections.filter((c) => c.slug !== exclude);
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((c, i) => (
        <StaggerItem key={c.slug}>
          <Link
            href={"/notion-templates/" + c.slug}
            className="group flex h-full flex-col rounded-[20px] bg-white p-5 shadow-block transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 hover:shadow-lift"
          >
            <div className="flex items-center gap-2">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full text-[24px] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                style={{ background: tones[i % tones.length] }}
                aria-hidden="true"
              >
                {c.icon}
              </span>
              <span className="ml-auto rounded-full bg-[#FFF1C9] px-2.5 py-0.5 text-[12px] font-semibold text-ink shadow-[0_0_0_1px_rgba(14,14,14,0.14)]">
                Coming soon
              </span>
            </div>
            <h3 className="mt-4 text-[18px] font-semibold leading-snug">{c.name}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{c.line}</p>
            <span className="mt-auto pt-4 text-[13.5px] font-medium text-accent group-hover:underline">What it will include →</span>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
