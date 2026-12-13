// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { FRESH_MS, earlyTapsScript, lastTaps, owed, type Early } from "./early-taps";

const early = () => (window as unknown as { __lumeEarly: Early }).__lumeEarly;
const el = (id: string) => document.getElementById(id)!;

beforeEach(() => {
  (window as unknown as { __lumeEarly?: Early }).__lumeEarly?.stop();
  document.body.innerHTML = `
    <button type="button" id="late" role="checkbox" aria-checked="false"><span id="words">Late</span></button>
    <button type="button" id="menu" aria-expanded="false">Menu</button>
    <button type="button" id="copy">Copy</button>
    <button type="button" id="off" disabled>Off</button>
    <button type="submit" id="send">Send</button><a id="link" href="#x">Link</a>`;
  new Function(earlyTapsScript)();
});

describe("taps made before the page's code is ready", () => {
  it("keeps buttons, tapped anywhere inside, and leaves what the browser does by itself", () => {
    for (const id of ["words", "menu", "copy", "off", "link"]) el(id).click();
    expect(early().taps.map((t) => t.el.id)).toEqual(["late", "menu", "copy"]);
    early().stop();
    el("copy").click();
    expect(early().taps).toHaveLength(3);
  });
  it("an answer nobody heard is owed, however long ago; one the page answered isn't", () => {
    el("late").click();
    const [t] = early().taps;
    expect(owed(t!, t!.at + 60_000)).toBe(true);
    el("late").setAttribute("aria-checked", "true");
    expect(owed(t!, t!.at)).toBe(false);
  });
  it("tapped twice because nothing seemed to happen means yes, not yes and then no", () => {
    el("late").click();
    el("menu").click();
    el("late").click();
    const last = lastTaps(early().taps);
    expect(last.map((t) => t.el.id)).toEqual(["menu", "late"]);
    expect(owed(last[1]!, last[1]!.at)).toBe(true);
  });
  it("ticked by the page, then tapped again to take it back: that's what's owed", () => {
    el("late").setAttribute("aria-checked", "true");
    el("late").click();
    const t = early().taps[0]!;
    expect(owed(t, t.at)).toBe(true);
    el("late").setAttribute("aria-checked", "false");
    expect(owed(t, t.at)).toBe(false);
  });
  it("an old tap never opens the menu out of nowhere", () => {
    el("menu").click();
    const t = early().taps[0]!;
    expect(owed(t, t.at + FRESH_MS - 1)).toBe(true);
    // A hair past it: a tap's time has decimals, and adding then taking away a round number can land just short.
    expect(owed(t, t.at + FRESH_MS + 0.01)).toBe(false);
  });
  it("a button with nothing to show is pressed only if React can't have heard it", () => {
    el("copy").click();
    expect(owed(early().taps[0]!, early().taps[0]!.at)).toBe(true);
    (document as unknown as Record<string, boolean>)["_reactListening1"] = true;
    el("copy").click();
    expect(owed(early().taps[1]!, early().taps[1]!.at)).toBe(false);
    delete (document as unknown as Record<string, boolean>)["_reactListening1"];
  });
  it("a button that's gone is owed nothing", () => {
    el("late").click();
    el("late").remove();
    expect(owed(early().taps[0]!, early().taps[0]!.at)).toBe(false);
  });
});
