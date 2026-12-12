import type { ReactNode } from "react";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { Footer } from "@/site/Closing";
import { Enquire } from "@/site/Enquire";
import { MobileBar } from "@/site/MobileBar";
import { Nav } from "@/site/Nav";
import { QuickQuestion } from "@/site/QuickQuestion";
import { hello, WHATSAPP } from "@/site/whatsapp-link";
import { ThemeProvider } from "@/theme/ThemeProvider";

/**
 * The frame every written page shares with the homepage: the bar, the page, the demo form with this page's own
 * heading, the foot, and on phones the two ways to get in touch.
 */
export function PageShell({
  children,
  demo,
  about,
  ld,
}: {
  children: ReactNode;
  /** The heading over the demo form. */
  demo: string;
  /** What the visitor is asking about, for the WhatsApp message. */
  about?: string;
  ld: Record<string, unknown>[];
}) {
  return (
    <ThemeProvider>
      <a className="skip" href="#main">
        Skip to the page
      </a>
      <SmoothScroll />
      <div className="site">
        <Nav />
        <main id="main">
          {children}
          <Enquire whatsapp={WHATSAPP} heading={demo} message={hello(about)} />
        </main>
        <Footer />
        <MobileBar message={hello(about)} />
        <QuickQuestion />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </ThemeProvider>
  );
}
