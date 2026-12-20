import { chromium } from "playwright";
import { preview } from "vite";
import { readFileSync } from "node:fs";
const songs = JSON.parse(readFileSync("src/songs.json")).sort(
  (a, b) => a.order - b.order,
);
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("docs/screens", { recursive: true });
const server = await preview({
  base: "/carol/",
  preview: { host: "127.0.0.1" },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const shot = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() =>
      Promise.all(
        document
          .querySelector(".book")
          ?.getAnimations({ subtree: true })
          .map((a) => a.finished) ?? [],
      ),
    );
    await page.screenshot({
      path: "docs/screens/" + name + ".jpg",
      quality: 86,
    });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name,
    );
  };
  await page.goto(server.resolvedUrls.local[0]);
  await page.locator(".enter").waitFor();
  for (const t of [1100, 2600, 5300]) {
    await page.evaluate(
      (t) =>
        document.getAnimations().forEach((a) => {
          a.pause();
          a.currentTime = t;
        }),
      t,
    );
    await shot("scene-" + t);
  }
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.reload();
  for (const [width, height] of [
    [342, 749],
    [360, 740],
    [375, 667],
    [430, 932],
    [412, 915],
    [768, 1024],
    [1366, 768],
    [1920, 1080],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await shot("welcome-" + width);
    assert(
      await page
        .locator(".enter")
        .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
      String(width),
    );
    await page.click(".enter");
    await page.waitForSelector(".row");
    await shot("list-" + width);
    await page.click(".row");
    await page.waitForSelector("article");
    await shot("reader-" + width);
    await page.goto(server.resolvedUrls.local[0] + "#/");
    await page.waitForSelector(".enter");
  }
  await page.click(".enter");
  await page.fill("input", "no-such-song-999999");
  assert.equal(await page.locator(".row").count(), 0);
  await page.fill("input", "");
  assert.equal(await page.locator(".row").count(), songs.length);
  await page.click(".row");
  await page.click("#manglish");
  await page.click("#theme");
  for (let i = 0; i < 8; i++) await page.click("#plus");
  await shot("large");
  if (songs.length > 1) {
    await page.click(".next");
    await page.waitForURL("**/#/song/" + songs[1].id);
  }
  if (songs.length > 1)
    await page.waitForFunction(
      (t) => document.querySelector("article h1")?.textContent === t,
      songs[1].title.en ?? songs[1].title.manglish,
    );
  await shot("next");
  await page.context().setOffline(true);
  await page.reload();
  await page.waitForSelector(".light article");
  assert.equal(await page.getAttribute("#manglish", "aria-pressed"), "true");
  if (songs.length > 1) await page.click("footer a:first-child");
  await page.waitForURL("**/#/song/" + songs[0].id);
  await page.waitForFunction(
    (t) => document.querySelector("article h1")?.textContent === t,
    songs[0].title.en ?? songs[0].title.manglish,
  );
  assert.equal(
    await page.textContent("article h1"),
    songs[0].title.en ?? songs[0].title.manglish,
  );
  await shot("offline");
  assert.deepEqual(errors, []);
  console.log("Passed");
} finally {
  await browser.close();
  server.httpServer.close();
}
