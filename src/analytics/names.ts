/**
 * What a click is called in the website's analytics (spec 2026-12-12). A control is named by its tag, its label or
 * its own words; anything inside [data-private] (the thanks that repeats what a visitor typed) is named by its kind
 * only. A rage click can land on any text, so it's never named by the text it landed on.
 */
const tagOf = (el: Element) => el.closest("[data-track]")?.getAttribute("data-track") ?? null;
const labelOf = (el: Element) => el.getAttribute("aria-label")?.trim() || null;

export function clickName(el: Element): string {
  const named = tagOf(el) ?? labelOf(el);
  if (named) return named;
  if (el.closest("[data-private], input, textarea, select")) return el.tagName.toLowerCase();
  return (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60) || el.tagName.toLowerCase();
}

export function rageName(el: Element): string {
  const named = tagOf(el) ?? labelOf(el);
  if (named) return named;
  const section = el.closest("section[id]")?.id;
  return section ? `${el.tagName.toLowerCase()} in ${section}` : el.tagName.toLowerCase();
}
