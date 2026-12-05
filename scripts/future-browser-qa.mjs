import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const p = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto(
  process.env.PAGES_TEST_URL || "http://127.0.0.1:4174/portofolio_indra/",
);
await p.waitForTimeout(2500);
await expect(p.locator(".hero h1")).toContainText("experiences");
await p.screenshot({ path: ".qa/future-hero.png" });
await p.locator(".sound-dock").scrollIntoViewIfNeeded();
await p.waitForTimeout(400);
expect((await p.locator(".sound-dock").boundingBox()).height).toBeLessThan(260);
await p.locator(".sound-dock").screenshot({ path: ".qa/future-music.png" });
await p.getByRole("button", { name: "Daftar lagu", exact: true }).click();
await expect(p.locator(".sound-queue button")).toHaveCount(10);
await p.getByRole("button", { name: "Acak lagu", exact: true }).click();
await expect(p.locator(".sound-video iframe")).toHaveCount(1);
await p.getByRole("button", { name: "Tutup dan hentikan pemutar" }).click();
await expect(p.locator(".sound-video iframe")).toHaveCount(0);
await p.getByRole("tab", { name: "Tech Stack" }).click();
await expect(p.locator(".skill-tile")).toHaveCount(15);
await expect(p.locator(".language-summary")).toContainText(
  "PHP & JavaScript · Mahir",
);
await p.getByRole("button", { name: "PHP", exact: true }).click();
await expect(p.locator(".skill-inspector .skill-level")).toHaveText("Mahir");
await p.getByRole("button", { name: "Kotlin", exact: true }).click();
await expect(p.locator(".skill-inspector")).toContainText("Android");
await expect(p.locator(".skill-inspector .skill-level")).toHaveText(
  "Eksplorasi",
);
await p.getByRole("button", { name: "Language", exact: true }).click();
await expect(p.locator(".skill-tile")).toHaveCount(5);
await p.getByRole("button", { name: "All", exact: true }).click();
await p
  .locator(".skill-explorer")
  .screenshot({ path: ".qa/future-skills.png" });
await p.locator("#playground").scrollIntoViewIfNeeded();
await p.waitForTimeout(400);
expect(
  (await p.locator(".gesture-stage").boundingBox()).height,
).toBeLessThanOrEqual(250);
expect(
  (await p.locator(".gesture-shell").boundingBox()).width,
).toBeLessThanOrEqual(980);
await p.getByRole("button", { name: "Heart", exact: true }).click();
await expect(
  p.getByRole("button", { name: "Heart", exact: true }),
).toHaveAttribute("aria-pressed", "true");
await p.locator("#playground").screenshot({ path: ".qa/future-lab.png" });
await p.evaluate(() =>
  Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
    value: () => Promise.reject(new DOMException("Denied", "NotAllowedError")),
  }),
);
await p.getByRole("button", { name: "Aktifkan hand tracking" }).click();
await expect(p.locator(".lab-bottom [role=status]")).toContainText(
  "Izin kamera ditolak",
);
for (const width of [390, 768, 1440]) {
  await p.setViewportSize({ width, height: 900 });
  await p.waitForTimeout(150);
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(width + 1);
}
await p.setViewportSize({ width: 390, height: 844 });
expect(
  (await p.locator(".gesture-stage").boundingBox()).height,
).toBeLessThanOrEqual(210);
await p
  .locator("#playground")
  .screenshot({ path: ".qa/future-mobile-lab.png" });
expect(errors).toEqual([]);
console.log(
  "PASS compact music, 15 skills with proficiency, compact gesture lab, responsive interaction, no JS errors",
);
await browser.close();
