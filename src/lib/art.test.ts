// @vitest-environment node
import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { ALL } from "@/pages-content";
import { artName } from "./art";

it.each(ALL.map((p) => p.path))("%s has its picture, on the page and in its link preview", (path) => {
  const name = artName(path);
  expect(name).not.toBeNull();
  expect(existsSync(`public/art/${name}.webp`), `public/art/${name}.webp`).toBe(true);
  expect(existsSync(`src/lib/og-art/${name}.jpg`), `src/lib/og-art/${name}.jpg`).toBe(true);
});
