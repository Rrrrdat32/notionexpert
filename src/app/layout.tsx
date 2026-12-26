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
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
