import { SmoothScroll } from "@/motion/SmoothScroll";
import { Acts } from "@/site/Acts";
import { Ai } from "@/site/Ai";
import { Cost } from "@/site/Cost";
import { Faq, Footer, Own } from "@/site/Closing";
import { Enquire } from "@/site/Enquire";
import { Hero } from "@/site/Hero";
import { Industries } from "@/site/Industries";
import { Inside } from "@/site/Inside";
import { MobileBar } from "@/site/MobileBar";
import { Nav } from "@/site/Nav";
import { QuickQuestion } from "@/site/QuickQuestion";
import { Problem } from "@/site/Problem";
import { Product } from "@/site/Product";
import { hello, WHATSAPP } from "@/site/whatsapp-link";
import { industries } from "@/pages-content";
import { homeData } from "@/lib/structured-data";
import { ThemeProvider } from "@/theme/ThemeProvider";

/**
 * lumecrm.in, rebuilt from nothing (owner, 2026-11-11). The page argues in order: the problem, live (leads waiting
 * and cooling in the hero, gathered into LUME by the scroll); one lead's ordinary day, lost; then LUME in three
 * words (capture, manage, engage), its features as small moving pictures, LUME AI at work, the real screens, the
 * visitor's own sum, every trade in its own words, where the data lives, the questions, and the demo.
 * Shown, not explained (owner, 2026-12-13): few words here; the written pages carry the detail.
 */
export default function Home() {
  return (
    <ThemeProvider>
      <a className="skip" href="#main">
        Skip to the page
      </a>
      <SmoothScroll />
      <div className="site">
        <Nav />
        <main id="main">
          <Hero />
          <Problem />
          <Acts />
          <Inside />
          <Ai />
          <Product />
          <Cost />
          <Industries cards={industries.map(({ path, name, first }) => ({ path, name, first }))} />
          <Own />
          <Faq />
          <Enquire whatsapp={WHATSAPP} />
        </main>
        <Footer />
        <MobileBar message={hello()} />
        <QuickQuestion />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeData()) }} />
    </ThemeProvider>
  );
}
