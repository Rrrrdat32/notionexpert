import Image from "next/image";
import Link from "next/link";
import { Doodle, Reveal } from "@/components/Motion";
import { site } from "@/data/site";

export function SoonCta({ title = "Be first when the templates launch" }: { title?: string }) {
  return (
    <section className="px-4 pb-16 pt-6 sm:px-6">
      <Reveal y={40} className="mx-auto max-w-[1160px]">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-white sm:px-14">
          <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <Image src="/logo-white.png" alt="" width={557} height={240} className="mb-6 h-12 w-auto" />
              <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">{title}</h2>
              <p className="mt-3 max-w-[480px] text-[16.5px] text-white/75">
                The Notion Expert templates are coming soon. Send us a note and we will tell you when the store opens.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.contactUrl} target="_blank" rel="noopener noreferrer" className="ne-cta inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15.5px] font-medium text-ink transition-transform hover:-translate-y-0.5">
                  Contact us <span className="ne-cta-arrow" aria-hidden="true">→</span>
                </a>
                <Link href="/notion-templates" className="rounded-full px-6 py-3.5 text-[15.5px] font-medium text-white shadow-[0_0_0_1.5px_rgba(255,255,255,0.5)] transition-colors hover:bg-white/10">
                  See what is coming
                </Link>
              </div>
            </div>
            <Doodle src="/illustrations/climb.png" w={900} h={704} invert className="mx-auto w-full max-w-[400px]" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
