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
const state = await p.locator("video.lab-camera").evaluate((v) => ({
  ready: v.readyState,
  width: v.videoWidth,
  height: v.videoHeight,
  visibleOpacity: getComputedStyle(v).opacity,
  tracks: v.srcObject?.getTracks().map((t) => t.readyState),
}));
console.log(state);
const stage = await p.locator(".gesture-stage").boundingBox();
expect(
  Math.abs(
    stage.width / stage.height -
      Math.min(4 / 3, Math.max(4 / 5, state.width / state.height)),
  ),
).toBeLessThan(0.01);
expect(state.visibleOpacity).toBe("0");
const cameraPixel = await p
  .locator(".gesture-stage canvas")
  .evaluate((canvas) => {
    const pixel = canvas.getContext("2d").getImageData(20, 20, 1, 1).data;
    return { red: pixel[0], green: pixel[1] };
  });
expect(cameraPixel.green).toBeGreaterThan(cameraPixel.red);
await p.locator(".gesture-stage").screenshot({ path: ".qa/camera-frame.png" });
for (const width of [390, 768, 1280]) {
  await p.setViewportSize({ width, height: 900 });
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(width + 1);
}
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
