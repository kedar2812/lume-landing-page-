import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Rich } from "./Rich";

/** The written pages' little language: **bold** and [links], nothing else. */
describe("Rich", () => {
  it("draws bold and links, with other sites opening safely in their own tab", () => {
    render(
      <p>
        <Rich text="Read **this** and [clinics](/for/clinics), or [Meta](https://developers.facebook.com/x)." />
      </p>,
    );
    expect(screen.getByText("this").tagName).toBe("STRONG");
    expect(screen.getByRole("link", { name: "clinics" })).toHaveAttribute("href", "/for/clinics");
    const out = screen.getByRole("link", { name: "Meta" });
    expect(out).toHaveAttribute("rel", "noopener");
    expect(out).toHaveAttribute("target", "_blank");
  });
  it("leaves brackets in a message alone", () => {
    render(<p data-testid="m">{<Rich text="Hi [name], it's [price]." />}</p>);
    expect(screen.getByTestId("m")).toHaveTextContent("Hi [name], it's [price].");
  });
});
