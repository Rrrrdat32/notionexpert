import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { BackToTop, ScrollProgress } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/schema";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-serif", display: "swap" });

const title = site.name + " · Notion templates coming soon";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · " + site.name },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Notion templates",
    "Notion template store",
    "Notion content calendar",
    "Notion SEO template",
    "Notion CRM for freelancers",
    "Notion client portal",
    "Notion SOP template",
    "Notion weekly planner",
    "Notion finance tracker",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "productivity",
  alternates: { canonical: "/", types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] } },
  openGraph: { type: "website", siteName: site.name, title, description: site.description, url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined, other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined },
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
        <JsonLd data={[organizationSchema, websiteSchema]} />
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
