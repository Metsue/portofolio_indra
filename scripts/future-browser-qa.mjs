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
await p.locator(".focus-explorer").scrollIntoViewIfNeeded();
await expect(p.locator(".focus-story")).toContainText("PyroRescue");
await p.getByRole("button", { name: /Lingkungan/ }).click();
await expect(p.locator(".focus-story")).toContainText("SiagaGambut");
await p.getByRole("button", { name: /Keseharian/ }).click();
await expect(p.locator(".focus-story")).toContainText("SIPKOS");
await p
  .locator(".focus-explorer")
  .screenshot({ path: ".qa/focus-explorer.png" });
await p.getByRole("link", { name: /Lihat SIPKOS/ }).click();
await expect(p.locator(".detail-page h1")).toContainText("SIPKOS");
await p.goBack();
await expect(p.locator(".focus-explorer")).toBeVisible();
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
await p.getByRole("button", { name: "Kotlin", exact: true }).click();
await expect(p.locator(".skill-inspector")).toContainText("Android");
await p.getByRole("button", { name: "Language", exact: true }).click();
await expect(p.locator(".skill-tile")).toHaveCount(5);
await p.getByRole("button", { name: "All", exact: true }).click();
await p.getByRole("tab", { name: "Projects" }).click();
await expect(p.locator(".project-card")).toHaveCount(3);
expect(
  (await p.locator(".project-featured").boundingBox()).width,
).toBeGreaterThan(900);
await p
  .locator(".project-grid")
  .screenshot({ path: ".qa/featured-projects.png" });
await p.getByRole("tab", { name: "Tech Stack" }).click();
await p
  .locator(".skill-explorer")
  .screenshot({ path: ".qa/future-skills.png" });
await p.locator("#playground").scrollIntoViewIfNeeded();
await p.waitForTimeout(400);
const stage = await p.locator(".gesture-stage").boundingBox();
expect(stage.width).toBeLessThanOrEqual(400);
expect(Math.abs(stage.width / stage.height - 4 / 5)).toBeLessThan(0.01);
await p.getByRole("button", { name: "Heart", exact: true }).click();
await expect(
  p.getByRole("button", { name: "Heart", exact: true }),
).toHaveAttribute("aria-pressed", "true");
await p.locator(".gesture-stage").click({ position: { x: 120, y: 160 } });
await p.getByRole("button", { name: /Lepaskan pulse/ }).click();
await expect(p.locator(".lab-burst-count")).toContainText("01 PULSES");
await p.locator(".gesture-stage").hover({ position: { x: 170, y: 180 } });
await p.mouse.down();
await p.waitForTimeout(330);
await p.mouse.up();
await expect(p.locator(".lab-burst-count")).toContainText("02 PULSES");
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
const mobileStage = await p.locator(".gesture-stage").boundingBox();
expect(Math.abs(mobileStage.width / mobileStage.height - 4 / 5)).toBeLessThan(
  0.01,
);
await p
  .locator("#playground")
  .screenshot({ path: ".qa/future-mobile-lab.png" });
expect(errors).toEqual([]);
console.log(
  "PASS focus stories, featured projects, music, skills, portrait gesture lab, pulse and drag actions, permission denial, responsive overflow, no JS errors",
);
await browser.close();
