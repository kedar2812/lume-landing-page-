import Image from "next/image";
import Link from "next/link";
import { CookieChoices } from "@/analytics/CookieCard";
import { Rise, Scrub } from "@/motion/scroll";
import { Band, Lift } from "./ClosingMotion";
import s from "./closing.module.css";
import x from "./section.module.css";
import { QA } from "./faq";
import { guides, industries, products, versus } from "@/pages-content";

const OWN = [
  "Every business runs its own LUME. Nothing is shared with any other.",
  "Google Sheets, Calendly, Google Calendar and WhatsApp stay off until you switch them on.",
  "Your leads leave your server only for the integrations you chose.",
];

/** Where the data lives, said once and large: it's the question every owner asks before the demo. */
export function Own() {
  return (
    <Band className={`${x.section} ${s.own}`} labelledBy="own-h">
      <div className="wrap">
        <Scrub id="own-h" className={s.statement} text="Your own LUME, on your own server." />
        <ul className={s.ownList}>
          {OWN.map((t, i) => (
            <Rise as="li" key={t} delay={i * 0.1}>
              {t}
            </Rise>
          ))}
        </ul>
      </div>
    </Band>
  );
}

/** The questions people ask before they enquire. Native disclosure: keyboard and no-JavaScript safe. */
export function Faq() {
  return (
    <section id="questions" className={x.section} aria-labelledby="faq-h">
      <div className={`wrap ${s.faq}`}>
        <Scrub id="faq-h" className={x.h2} text="Asked before every demo." />
        <div>
          {QA.map(([q, a]) => (
            <details key={q} name="faq" className={s.item}>
              <summary>
                <span>{q}</span>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Every page of the site, at the foot of every page. */
const MAP: [string, { path: string; name: string }[]][] = [
  ["LUME", products],
  ["Use cases", industries],
  ["Compare", versus],
  ["Guides", guides],
];

/** The foot of every page: Google's Limited Use statement (as verified), the documents, the owner. */
export function Footer() {
  return (
    <footer className={s.foot}>
      <div className="wrap">
        <div className={s.footTop}>
          <p className={s.google}>
            Continue with Google is optional. It lets you import the Google Sheets you pick in Google’s own
            picker, and shows your meetings with leads from calendars you own. Only if you switch on Google
            Meet links does LUME add the calls LUME AI books to a “LUME calls” calendar of its own, with a
            Meet link; it never changes your own calendars or events. See the{" "}
            <Link href="/privacy">privacy policy</Link> for exactly what LUME reads and adds. LUME’s use of
            information received from Google APIs adheres to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
          <nav aria-label="Documents" className={s.docs}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="mailto:hello@lumecrm.in">hello@lumecrm.in</a>
            <CookieChoices className={s.choices} />
          </nav>
        </div>
        <nav aria-label="All pages" className={s.map}>
          {MAP.map(([title, list]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {list.map((p) => (
                  <li key={p.path}>
                    <Link href={p.path}>{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Lift className={s.word}>
          <Image
            src="/lume-mark.png"
            alt=""
            width={2309}
            height={2485}
            sizes="(max-width: 900px) 25vw, 300px"
          />
          LUME
        </Lift>
        <p className={s.copy}>© 2026 LUME. Kedar Uttam Gurav.</p>
      </div>
    </footer>
  );
}
