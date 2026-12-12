import { describe, expect, it } from "vitest";
import { clickName, rageName } from "./names";

/** What a click is called in the dashboard (spec 2026-12-12): never anything a visitor typed. */
const html = (h: string) => {
  document.body.innerHTML = h;
  return document.body;
};

describe("rageName", () => {
  it("never reads a page's text: the number a visitor typed, shown back on the thanks, stays on the page", () => {
    const b = html(
      '<main><section id="demo"><div><p>Reply coming at <b id="n">+91 98123 45678</b></p></div></section></main>',
    );
    const name = rageName(b.querySelector("#n")!);
    expect(name).not.toContain("98123");
    expect(name).toBe("b in demo");
  });
  it("uses a tag or a label when there is one", () => {
    const b = html(
      '<div data-track="Demo sent"><b id="n">Asha</b></div><button id="c" aria-label="Close">x</button>',
    );
    expect(rageName(b.querySelector("#n")!)).toBe("Demo sent");
    expect(rageName(b.querySelector("#c")!)).toBe("Close");
  });
});

describe("clickName", () => {
  it("names a button by its words, a tag first", () => {
    const b = html(
      '<button id="a">Book a demo</button><a id="t" data-track="Nav: WhatsApp" href="#">Chat</a>',
    );
    expect(clickName(b.querySelector("#a")!)).toBe("Book a demo");
    expect(clickName(b.querySelector("#t")!)).toBe("Nav: WhatsApp");
  });
  it("never reads inside a form field or anything marked private", () => {
    const b = html('<div data-private><button id="p">Asha Verma</button></div>');
    expect(clickName(b.querySelector("#p")!)).toBe("button");
  });
});
