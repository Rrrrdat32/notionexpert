"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { IconClose, IconMenu } from "./Icons";

const nav = [
  { href: "/notion-templates", label: "Collections" },
  { href: "/#launch", label: "What's coming" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);


  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        initial={reduce ? false : { y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto flex h-14 max-w-[1160px] items-center gap-2 rounded-full bg-white/85 pl-4 pr-2 shadow-block backdrop-blur supports-[backdrop-filter]:bg-white/70 sm:pl-5"
      >
        <Link href="/" className="flex items-center gap-2 rounded-md py-1 pr-2" aria-label={`${site.name} home`}>
          <Image src="/logo.png" alt="" width={557} height={240} priority className="h-8 w-auto sm:h-9" />
        </Link>

        <nav aria-label="Main" className="ml-3 hidden items-center gap-0.5 lg:flex">
          <Link href="/templates" className="rounded-full px-3 py-1.5 text-[14px] text-ink-soft transition-colors hover:bg-[#F6E3E7] hover:text-ink">
            Templates
          </Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3 py-1.5 text-[14px] text-ink-soft transition-colors hover:bg-[#F6E3E7] hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <span className="hidden items-center gap-1.5 rounded-full bg-[#FFF1C9] px-3 py-1.5 text-[12.5px] font-medium text-ink shadow-[0_0_0_1px_rgba(14,14,14,0.16)] md:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5484D]" aria-hidden="true" /> Coming soon
          </span>
          <Link
            href={site.contactUrl}
            className="ne-cta hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13.5px] font-medium text-white transition-transform hover:-translate-y-[1px] hover:bg-[#2B2A26] sm:inline-flex"
          >
            Get notified <span className="ne-cta-arrow" aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label="Menu"
            className="rounded-full p-2 text-ink-soft hover:bg-hover lg:hidden"
          >
            {menu ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label="Mobile"
            initial={reduce ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            className="mx-auto mt-2 max-w-[1160px] rounded-[22px] bg-white p-2 shadow-lift lg:hidden"
          >
            {[{ href: "/templates", label: "Templates" }, ...nav].map((n, i) => (
              <motion.div key={n.href} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduce ? 0 : 0.04 * i }}>
                <Link href={n.href} className="block rounded-full px-4 py-2.5 text-[15px] hover:bg-[#F6E3E7]">
                  {n.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}
