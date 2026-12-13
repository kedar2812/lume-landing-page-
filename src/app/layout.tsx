import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Inter } from "next/font/google";
import { Analytics } from "@/analytics/Analytics";
import { EarlyTaps } from "@/site/EarlyTaps";
import { earlyTapsScript } from "@/site/early-taps";
import { ScrollBar } from "@/components/ScrollBar";
import type { ReactNode } from "react";
import { structuredData } from "@/lib/structured-data";
import { themeScript } from "@/theme/theme-script";
import "@/styles/global.css";

/** The site's voice: one clean grotesk, heavy and tight in headlines, plain at reading sizes. */
const display = Host_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
/** LUME's own typeface, for the screens rebuilt in HTML (they read as the real app). */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://lumecrm.in"),
  title: { default: "LUME: lead management software with WhatsApp built in", template: "%s · LUME" },
  description:
    "Lead management software and WhatsApp CRM for teams in India and the UAE: every lead in one list, LUME AI following up on WhatsApp, calls booked. On your own server.",
  alternates: { canonical: "/" },
  applicationName: "LUME",
  openGraph: {
    type: "website",
    siteName: "LUME",
    url: "https://lumecrm.in",
    title: "LUME — every lead, answered while it's still warm",
    description:
      "Every lead in one list, LUME AI talking on WhatsApp to the ones you choose, calls booked on your calendar. Your own LUME, on your own server.",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#141518" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: earlyTapsScript }} />
        {/* Without JavaScript nothing builds with the scroll: show every built piece finished. */}
        <noscript>
          <style>
            {
              "[data-rise]{animation:none!important}[data-scrub] span{opacity:1!important}[data-tilt]{transform:none!important;opacity:1!important}[data-story],[data-story] *{height:auto!important;max-height:none!important}[data-story]>*{position:static!important}[data-rail]{height:auto!important}[data-rail]>*{position:static!important;height:auto!important;padding-block:60px}[data-rail]>*>*{overflow-x:auto!important}[data-acts],[data-acts]>*{height:auto!important;position:static!important}[data-acts] *{opacity:1!important;visibility:visible!important;transform:none!important}[data-acts] .wrap,[data-acts] article{display:grid!important;grid-template:none!important;height:auto!important}[data-acts] article>*{grid-area:auto!important}"
            }
          </style>
        </noscript>
      </head>
      <body>
        {children}
        <ScrollBar />
        <Analytics />
        <EarlyTaps />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
        />
      </body>
    </html>
  );
}
