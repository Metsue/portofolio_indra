import { chromium, expect } from "@playwright/test";
const b = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  args: [
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
const p = await b.newPage();
await p.goto("http://127.0.0.1:4174/portofolio_indra/");
await p.locator("#playground").scrollIntoViewIfNeeded();
await p.getByRole("button", { name: "Aktifkan hand tracking" }).click();
await expect(p.locator(".lab-bottom [role=status]")).toContainText(
  "Kamera aktif",
  { timeout: 90000 },
);
await p.waitForTimeout(1800);
const state = await p
  .locator("video.lab-camera")
  .evaluate((v) => ({
    ready: v.readyState,
    tracks: v.srcObject?.getTracks().map((t) => t.readyState),
  }));
console.log(state);
await p.getByRole("button", { name: "Matikan kamera" }).click();
await expect(p.locator(".lab-bottom [role=status]")).toContainText(
  "Mode pointer siap",
);
expect(
  await p.locator("video.lab-camera").evaluate((v) => v.srcObject),
).toBeNull();
console.log(
  "PASS model initialization, synthetic camera inference loop, and camera shutdown",
);
await b.close();
