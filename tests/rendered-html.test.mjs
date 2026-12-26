// Run after `next build`: checks the prerendered home page.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../.next/server/app/index.html", import.meta.url), "utf8");

test("client and GitHub projects are on the page with their links", () => {
  for (const text of ["AKCCEL", "AccelUAV", "Box of Biryani", "acceluav.com", "boxofbiryani.com", "Albatross", "LKB Orbit"]) assert.ok(html.includes(text), text);
  for (const href of ["https://akccel.com", "https://github.com/lohithkrishnabhagavan95-png"]) assert.ok(html.includes(`href="${href}"`), href);
});

test("in-page links and the resume resolve", () => {
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `#${id}`);
  assert.ok(existsSync(new URL("../public/Lohith_Krishna_Bhagavan_Resume.pdf", import.meta.url)));
});
