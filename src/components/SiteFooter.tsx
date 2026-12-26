import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  const col = "text-[13.5px] text-ink-soft hover:text-ink";
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink text-[11px] font-bold text-white">NE</span>
            <span className="text-[15.5px] font-semibold">{site.name}</span>
          </div>
          <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-ink-soft">
            Ready-made Notion templates for publishers, freelancers and site builders.
          </p>
        </div>
        <nav aria-label="Shop">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wide text-ink-muted">Shop</p>
          <ul className="space-y-1.5">
            <li><Link className={col} href="/templates">All templates</Link></li>
            <li><Link className={col} href="/#featured">Featured</Link></li>
            <li><Link className={col} href="/#bundles">Bundle deals</Link></li>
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
          <span>© 2026 {site.name}</span>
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
