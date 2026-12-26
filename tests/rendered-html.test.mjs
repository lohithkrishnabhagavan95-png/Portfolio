// Run after `next build`: checks the prerendered home page.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../.next/server/app/index.html", import.meta.url), "utf8");

test("projects and contact links are on the page", () => {
  for (const text of ["AKCCEL", "Box of Biryani", "AccelUAV", "PolicyPal", "Restaurant QR Ordering", "Rakhi Racing", "Abhaya Infra", "LKB Orbit", "Albatross", "Brat"]) assert.ok(html.includes(text), text);
  for (const href of ["https://akccel.com", "https://boxofbiryani.in", "https://acceluav.in", "https://rakhi-wheels.vercel.app", "https://github.com/lohithkrishnabhagavan95-png/policypal", "https://github.com/lohithkrishnabhagavan95-png/DermAI", "https://github.com/lohithkrishnabhagavan95-png/restaurant-qr-ordering", "https://wa.me/917997143693"]) assert.ok(html.includes(`href="${href}`), href);
  assert.ok(!html.includes("Nexora"));
});

test("in-page links and the resume resolve", () => {
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `#${id}`);
  assert.ok(existsSync(new URL("../public/Lohith_Krishna_Bhagavan_Resume.pdf", import.meta.url)));
});
