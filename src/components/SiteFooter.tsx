import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { CurrentYear } from "./CurrentYear";

export function SiteFooter() {
  const col = "text-[13.5px] text-ink-soft hover:text-ink";
  return (
    <footer className="mt-6 border-t-[1.5px] border-ink bg-white/85 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/logo.png" alt={site.name} width={557} height={240} className="h-12 w-auto" />
          <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-ink-soft">
            Notion templates for publishers, freelancers and site builders. Coming soon.
          </p>
        </div>
        <nav aria-label="Templates">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Templates</p>
          <ul className="space-y-1.5">
            <li><Link className={col} href="/templates">Templates (coming soon)</Link></li>
            <li><Link className={col} href="/notion-templates">Template collections</Link></li>
            <li><Link className={col} href="/#launch">What's coming</Link></li>
            <li><Link className={col} href="/#faq">FAQ</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Support</p>
          <ul className="space-y-1.5">
            <li><Link className={col} href="/contact">Contact</Link></li>
            <li><Link className={col} href="/licensing">Licensing &amp; refunds</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Legal</p>
          <ul className="space-y-1.5">
            <li><Link className={col} href="/privacy">Privacy</Link></li>
            <li><Link className={col} href="/terms">Terms</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap gap-x-4 gap-y-1 px-4 py-4 text-[12.5px] text-ink-muted sm:px-6">
          <span>© <CurrentYear /> {site.name}</span>
          <a href="mailto:deals@ofaba.com" className="underline decoration-ink-faint underline-offset-2 hover:text-ink">deals@ofaba.com</a>
          <span>
            Systems proven in real workflows at{" "}
            <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-faint underline-offset-2 hover:text-ink">
              Ofaba.com
            </a>
          </span>
          <span className="sm:ml-auto">Independent store. Not affiliated with Notion Labs, Inc.</span>
        </div>
      </div>
    </footer>
  );
}
