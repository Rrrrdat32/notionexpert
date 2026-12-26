import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { BackToTop, ScrollProgress } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-serif", display: "swap" });

const title = site.name + " · Notion templates store";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · " + site.name },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title, description: site.description, url: "/" },
  twitter: { card: "summary", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#EAD7D3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body className="font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[120] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow-pop"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <div className="ne-frame">
          <div role="region" aria-label="Sale notice" className="border-b-[1.5px] border-ink bg-[linear-gradient(90deg,#F8C8D4_0%,#E6D3F2_50%,#C7DCFF_100%)] px-4 py-2 text-center text-[13.5px] font-medium text-ink">
            <span aria-hidden="true">🏷️</span> This domain &amp; project is for sale.{" "}
            <a href="https://www.ofaba.com/contact" target="_blank" rel="noopener noreferrer" className="ml-1 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-0.5 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-px">
              Contact us →
            </a>
          </div>
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
