// Checks the production build in Microsoft Edge. Run "npm run build" first.
// All checks: npm run check:browser      Some: npm run check:browser -- no-js reveal
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";

const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1280, height: 800 };

/** Opens the site in its own context and collects anything the page complains about. */
async function visit(browser, url, { path = "/", before, ...options } = {}) {
  const context = await browser.newContext({ viewport: DESKTOP, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.problems = [];
  page.motionLoaded = new Promise((resolve) =>
    page.on("requestfinished", (r) => {
      if (r.url().includes("/motionFeatures-")) resolve(r.url());
    }),
  );
  page.on("pageerror", (e) => page.problems.push(String(e)));
  page.on("console", (m) => {
    // Analytics only exists on Vercel.
    if (m.type() === "error" && !m.location().url.includes("/_vercel/"))
      page.problems.push(m.text());
  });
  // Fallback fonts are used, so a slow connection can't fail a check.
  await context.route("https://fonts.googleapis.com/**", (route) =>
    route.fulfill({ contentType: "text/css", body: "" }),
  );
  await before?.(page);
  await page.goto(url + path);
  return page;
}

const opacity = (locator) =>
  locator.evaluate((el) => Number(getComputedStyle(el).opacity));

const dialog = (page) => page.getByRole("dialog");
const place = (page) =>
  page.evaluate(() => location.pathname + location.search + location.hash);
const card = (page, id) => page.locator(`[data-project="${id}"]`);
const isPortfolio = async (page) =>
  assert.equal(await page.locator("h1").count(), 1, "left the portfolio");

/** Waits for Motion's second download, which starts once the page is idle. */
async function motionReady(page) {
  const file = await page.motionLoaded;
  // Importing it again waits until the page has run it.
  await page.evaluate((file) => import(file).then(() => {}), file);
  await page.waitForTimeout(100);
}

/** Opens LYS and waits for the opening animation to finish. */
async function openLys(page) {
  await motionReady(page);
  await card(page, "lys").click();
  await dialog(page).waitFor();
  await settled(page);
}

/** Waits until the dialog lies at rest, where nothing moves or scales it. */
async function settled(page) {
  await page.waitForFunction(() => {
    const el = document.querySelector('[role="dialog"]');
    return el && getComputedStyle(el).transform === "none";
  });
  let last;
  for (let same = 0; same < 4; ) {
    const b = JSON.stringify(await box(page));
    same = b === last ? same + 1 : 0;
    last = b;
    await page.waitForTimeout(60);
  }
}

const box = (page) => dialog(page).boundingBox();
const grip = (page) => page.locator("[data-grip]");

/** A finger that touches at x, y. Its moves are relative to there. */
async function touch(page, x, y) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type, dy) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y: y + dy }],
    });
  await send("touchStart", 0);
  let at = 0;
  const sent = []; // each one resolves only after a repaint, so don't wait in between
  return {
    async move(dy, ms = 400) {
      const from = at;
      const steps = Math.max(4, Math.round(ms / 25));
      for (let i = 1; i <= steps; i++) {
        at = from + ((dy - from) * i) / steps;
        sent.push(send("touchMove", at));
        await page.waitForTimeout(ms / steps);
      }
      await Promise.all(sent);
    },
    release: () => send("touchEnd", 0),
  };
}

/** Starts closing the sheet and stops the page's clock partway, so a finger has
 *  time to catch it. Needs `clock` in the page; page.clock.resume() continues. */
async function freezeWhileClosing(page, way, restY) {
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
  if (way === "X")
    await page.getByRole("button", { name: "Close" }).evaluate((el) => el.click());
  else await page.evaluate(() => history.back());
  await page.waitForTimeout(100); // the address changes outside the page's clock
  for (let i = 0; i < 20 && (await box(page)).y < restY + 30; i++)
    await page.clock.runFor(16);
  const { y } = await box(page);
  assert.ok(y >= restY + 30 && y < PHONE.height - 100, `partway: ${y}`);
}

const clock = (page) => page.clock.install();
const touchPhone = { viewport: PHONE, hasTouch: true, isMobile: true };

const checks = {
  "no-js": async ({ browser, url }) => {
    const page = await visit(browser, url, { javaScriptEnabled: false });
    assert.match(await page.locator("h1").innerText(), /James/);
    await page.getByText("TindaFlow", { exact: true }).first().waitFor();
    const html = await page.content();
    assert.ok(!/class="[^"]*\brise\b[^"]*\bwait\b/.test(html));
    for (const el of await page.locator(".rise").all())
      assert.equal(await opacity(el), 1);
    // The hero fades in with CSS alone, so give it time to finish.
    await page.waitForTimeout(2500);
    for (const el of await page
      .locator(".portrait img")
      .locator("xpath=ancestor-or-self::*")
      .all())
      assert.equal(await opacity(el), 1);
  },

  hydration: async ({ browser, url }) => {
    const page = await visit(browser, url);
    await page.waitForTimeout(1500);
    assert.deepEqual(page.problems, []);
  },

  "next-year": async ({ browser, url }) => {
    const page = await visit(browser, url, {
      before: (p) => p.clock.setFixedTime(new Date("2027-02-01T12:00:00")),
    });
    await page.locator("footer", { hasText: "© 2027" }).waitFor();
    assert.deepEqual(page.problems, []);
  },

  reveal: async ({ browser, url }) => {
    const page = await visit(browser, url, { viewport: PHONE });
    const last = page.locator(".rise").last();
    await page.waitForFunction(() => document.querySelector(".rise.wait"));
    assert.equal(await opacity(last), 0);
    await last.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const el = [...document.querySelectorAll(".rise")].at(-1);
      return getComputedStyle(el).opacity === "1";
    });
  },

  "tap-areas": async ({ browser, url }) => {
    for (const viewport of [{ width: 360, height: 740 }, PHONE]) {
      const page = await visit(browser, url, { viewport });
      const found = await page.evaluate(() => {
        const out = [];
        for (const card of document.querySelectorAll("#projects article")) {
          const name = card.querySelector("h3").textContent;
          const boxes = [...card.querySelectorAll("a, button")]
            .filter((el) => !el.querySelector("img"))
            .map((el) => el.getBoundingClientRect());
          boxes.forEach((a, i) => {
            if (a.height < 43.9) out.push(`${name}: ${a.height}px tall`);
            for (const b of boxes.slice(i + 1)) {
              const gap = Math.max(
                b.left - a.right,
                a.left - b.right,
                b.top - a.bottom,
                a.top - b.bottom,
              );
              if (gap < 7.9) out.push(`${name}: ${gap}px apart`);
            }
          });
        }
        const root = document.documentElement;
        if (root.scrollWidth > root.clientWidth) out.push("scrolls sideways");
        return out;
      });
      assert.deepEqual(found, [], `at ${viewport.width}px`);
    }
  },

  headlines: async ({ browser, url }) => {
    const page = await visit(browser, url);
    const wraps = await page
      .locator("h1, h2, h3")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).textWrap));
    assert.ok(wraps.length > 5);
    assert.deepEqual([...new Set(wraps)], ["balance"]);
  },

  "address-close": async ({ browser, url }) => {
    const page = await visit(browser, url);
    const ways = {
      X: () => page.getByRole("button", { name: "Close" }).click(),
      Escape: () => page.keyboard.press("Escape"),
      outside: () => page.mouse.click(5, 400),
      Back: () => page.goBack(),
    };
    for (const [name, close] of Object.entries(ways)) {
      await card(page, "arachnex").click();
      await dialog(page).waitFor();
      assert.equal(await place(page), "/?project=arachnex", name);
      await close();
      await dialog(page).waitFor({ state: "detached" });
      assert.equal(await place(page), "/", name);
    }
    await page.goForward();
    await dialog(page).waitFor();
    assert.equal(await place(page), "/?project=arachnex");
  },

  "address-double-close": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await card(page, "lys").click();
    await page.getByRole("button", { name: "Close" }).evaluate((el) => {
      el.click();
      el.click();
    });
    await dialog(page).waitFor({ state: "detached" });
    await page.waitForTimeout(500);
    await isPortfolio(page);
    assert.equal(await place(page), "/");
  },

  "address-reload": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await card(page, "lys").click();
    await dialog(page).waitFor();
    await page.reload();
    await dialog(page).waitFor();
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    await isPortfolio(page);
    assert.equal(await place(page), "/");
  },

  "address-direct": async ({ browser, url }) => {
    const page = await visit(browser, url, {
      path: "/?project=lys&fbclid=x#projects",
    });
    await dialog(page).getByText("LYS", { exact: true }).waitFor();
    assert.deepEqual(page.problems, []);
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    assert.equal(await place(page), "/?fbclid=x#projects");
    assert.ok(
      await card(page, "lys").evaluate((el) => el === document.activeElement),
    );
  },

  "address-unknown": async ({ browser, url }) => {
    const page = await visit(browser, url, { path: "/?project=nope" });
    await page.waitForFunction(() => location.search === "");
    assert.equal(await dialog(page).count(), 0);
  },

  "sheet-drag": async ({ browser, url }) => {
    const page = await visit(browser, url, touchPhone);
    await openLys(page);
    const rest = await box(page);
    assert.ok(Math.abs(rest.y + rest.height - PHONE.height) < 1.5, "at the bottom");

    let finger = await touch(page, 195, rest.y + 12);
    await finger.move(90);
    assert.ok((await box(page)).y > rest.y + 60, "follows the finger");
    await page.waitForTimeout(150); // hold still, so it isn't a flick
    await finger.release();
    await settled(page);
    assert.ok(Math.abs((await box(page)).y - rest.y) < 1.5, "springs back");

    finger = await touch(page, 195, rest.y + 12);
    await finger.move(rest.height * 0.4);
    await page.waitForTimeout(150);
    await finger.release();
    await dialog(page).waitFor({ state: "detached" });
    assert.equal(await place(page), "/");
  },

  "sheet-scroll": async ({ browser, url }) => {
    const page = await visit(browser, url, touchPhone);
    await openLys(page);
    const rest = await box(page);
    const text = page.locator("[data-scroll]");
    let finger = await touch(page, 195, 700);
    await finger.move(-250);
    await finger.release();
    assert.ok((await text.evaluate((el) => el.scrollTop)) > 100, "scrolls");
    finger = await touch(page, 195, 450);
    await finger.move(350, 200);
    await finger.release();
    await page.waitForTimeout(600);
    const { y } = await box(page);
    assert.ok(Math.abs(y - rest.y) < 1.5, `stays open: ${rest.y} to ${y}`);
  },

  "sheet-catch": async ({ browser, url }) => {
    for (const way of ["X", "Back"]) {
      const page = await visit(browser, url, { ...touchPhone, before: clock });
      await openLys(page);
      const rest = await box(page);
      await freezeWhileClosing(page, way, rest.y);
      const finger = await touch(page, 195, (await box(page)).y + 20);
      await page.clock.resume();
      await finger.move(-120, 200);
      await finger.release();
      await page.waitForTimeout(300);
      await settled(page);
      assert.equal(await dialog(page).count(), 1, `${way}: stays open`);
      assert.ok(Math.abs((await box(page)).y - rest.y) < 1.5, `${way}: at rest`);
      assert.equal(await place(page), "/?project=lys", way);
    }
  },

  "sheet-tap-while-closing": async ({ browser, url }) => {
    const page = await visit(browser, url, { ...touchPhone, before: clock });
    await openLys(page);
    const rest = await box(page);
    await freezeWhileClosing(page, "X", rest.y);
    const finger = await touch(page, 195, (await box(page)).y + 20);
    await page.clock.resume();
    await finger.release();
    await page.waitForTimeout(300);
      await settled(page);
    assert.ok(Math.abs((await box(page)).y - rest.y) < 1.5, "never left stuck");
  },

  "grow-from-card": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await motionReady(page);
    await card(page, "lys").scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const widths = await page.evaluate(async () => {
      document.querySelector('[data-project="lys"]').click();
      const seen = [];
      for (let i = 0; i < 60; i++) {
        await new Promise(requestAnimationFrame);
        const el = document.querySelector('[role="dialog"]');
        if (el) seen.push(el.getBoundingClientRect().width);
      }
      return seen;
    });
    assert.ok(widths[0] < widths.at(-1) - 20, `${widths[0]} to ${widths.at(-1)}`);
  },

  "no-motion-file": async ({ browser, url }) => {
    const page = await visit(browser, url, {
      before: (p) => p.route("**/motionFeatures-*.js", (r) => r.abort()),
    });
    await page.waitForTimeout(800);
    await card(page, "lys").click();
    await dialog(page).waitFor();
    assert.equal(await opacity(dialog(page)), 1);
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    assert.ok(!page.problems.some((p) => /uncaught|TypeError/i.test(p)));
  },

  "early-open": async ({ browser, url }) => {
    let letGo;
    const held = new Promise((resolve) => (letGo = resolve));
    const page = await visit(browser, url, {
      before: (p) =>
        p.route("**/motionFeatures-*.js", async (r) => {
          await held;
          await r.continue();
        }),
    });
    await card(page, "lys").click();
    await dialog(page).waitFor();
    assert.equal(await opacity(dialog(page)), 1);
    letGo();
    await motionReady(page);
    assert.equal(await opacity(dialog(page)), 1);
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    assert.equal(await place(page), "/");
  },

  resize: async ({ browser, url }) => {
    const page = await visit(browser, url, { viewport: PHONE });
    for (const size of [PHONE, { width: 844, height: 390 }, DESKTOP]) {
      await page.setViewportSize(PHONE);
      await openLys(page);
      await page.setViewportSize(size);
      await page.waitForTimeout(400);
      const b = await box(page);
      assert.ok(
        b.x >= -1 &&
          b.y >= -1 &&
          b.x + b.width <= size.width + 1 &&
          b.y + b.height <= size.height + 1,
        `fits ${size.width}x${size.height}: ${JSON.stringify(b)}`,
      );
      await page.getByRole("button", { name: "Close" }).click();
      await dialog(page).waitFor({ state: "detached" });
    }
  },

  reduced: async ({ browser, url }) => {
    const page = await visit(browser, url, { reducedMotion: "reduce" });
    await motionReady(page);
    const watch = (act) =>
      page.evaluate(async (act) => {
        if (act === "open")
          document.querySelector('[data-project="lys"]').click();
        else document.querySelector('[aria-label="Close"]').click();
        const seen = new Set();
        for (let i = 0; i < 40; i++) {
          await new Promise(requestAnimationFrame);
          const el = document.querySelector('[role="dialog"]');
          if (el) seen.add(getComputedStyle(el).transform);
        }
        return [...seen];
      }, act);
    assert.deepEqual(await watch("open"), ["none"]);
    assert.deepEqual(await watch("close"), ["none"]);
    await dialog(page).waitFor({ state: "detached" });
  },

  focus: async ({ browser, url }) => {
    const page = await visit(browser, url);
    await openLys(page);
    for (const key of ["Shift+Tab", "Tab", "Tab", "Tab", "Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      assert.ok(
        await dialog(page).evaluate((el) => el.contains(document.activeElement)),
        key,
      );
    }
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    assert.ok(
      await card(page, "lys").evaluate((el) => el === document.activeElement),
    );
  },

  "keyboard-scroll": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await openLys(page);
    await page.setViewportSize({ width: 1280, height: 500 });
    await page.keyboard.press("PageDown");
    await page.waitForFunction(
      () => document.querySelector("[data-scroll]").scrollTop > 50,
    );
  },

  "next-project-at-once": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await openLys(page);
    // The time from Escape until the page can be clicked again.
    const ms = await page.evaluate(async () => {
      const start = performance.now();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      while (document.querySelector('[role="dialog"]'))
        await new Promise(requestAnimationFrame);
      return performance.now() - start;
    });
    assert.ok(ms < 420, `blocked for ${Math.round(ms)} ms`);
  },

  "held-while-closing": async ({ browser, url }) => {
    for (const dy of [0, 40]) {
      const page = await visit(browser, url, touchPhone);
      await openLys(page);
      const finger = await touch(page, 195, (await box(page)).y + 60);
      if (dy) await finger.move(dy, 200);
      await page.keyboard.press("Escape");
      await dialog(page).waitFor({ state: "detached" });
      await finger.release();
      await page.waitForTimeout(500);
      assert.equal(await place(page), "/", `moved ${dy}px`);
      assert.deepEqual(page.problems, [], `moved ${dy}px`);
    }
  },

  "mouse-drag": async ({ browser, url }) => {
    const page = await visit(browser, url, { viewport: PHONE });
    await openLys(page);
    const { y } = await box(page);
    await page.mouse.move(150, y + 100);
    await page.mouse.down();
    // At a hand's pace: a fast jump is over before the browser starts its own
    // image drag.
    for (let dy = 5; dy <= 350; dy += 15) {
      await page.mouse.move(150, y + 100 + dy);
      await page.waitForTimeout(25);
    }
    await page.waitForTimeout(150);
    await page.mouse.up();
    await dialog(page).waitFor({ state: "detached" });
  },
};

const theme = (page) =>
  page.evaluate(() => document.documentElement.dataset.theme ?? "dark");
Object.assign(checks, {
  intro: async ({ browser, url }) => {
    const page = await visit(browser, url);
    const loader = page.locator(".loader");
    assert.equal(await loader.evaluate((el) => getComputedStyle(el).display), "grid");
    await loader.waitFor({ state: "hidden" }); // ends by itself
    await page.reload();
    assert.equal(
      await loader.evaluate((el) => getComputedStyle(el).display),
      "none",
      "once per visit",
    );
    const calm = await visit(browser, url, { reducedMotion: "reduce" });
    assert.ok(!(await calm.locator(".loader").isVisible()), "not with reduced motion");
  },

  theme: async ({ browser, url }) => {
    const page = await visit(browser, url);
    assert.equal(await theme(page), "dark");
    await page.getByRole("button", { name: "Switch between dark and light" }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme);
    await page.reload();
    assert.equal(await theme(page), "light", "remembered");
    assert.deepEqual(page.problems, []);
  },

  "tool-opens-filtered-project": async ({ browser, url }) => {
    const page = await visit(browser, url);
    await page.getByRole("button", { name: "Mobile", exact: true }).click();
    assert.equal(await page.locator("#projects article").count(), 2);
    await page.getByRole("button", { name: /^React\.js/ }).click();
    await page.locator(".tool-dialog").getByRole("button", { name: /LYS/ }).click();
    await page.waitForFunction(() => location.search === "?project=lys");
    await page.keyboard.press("Escape");
    await dialog(page).waitFor({ state: "detached" });
    assert.ok(
      await card(page, "lys").evaluate((el) => el === document.activeElement),
    );
  },

  suit: async ({ browser, url }) => {
    const reach = (page) =>
      page
        .locator(".portrait-suit")
        .evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue("--r")));
    const page = await visit(browser, url);
    const photo = page.locator(".portrait");
    assert.equal(await reach(page), 0, "hidden at first");
    await photo.hover();
    await page.waitForTimeout(700);
    assert.equal(await reach(page), 150, "shows around the cursor");
    await photo.click();
    await page.waitForTimeout(700);
    assert.ok((await reach(page)) > 1000, "a click shows all of it");

    const phone = await visit(browser, url, touchPhone);
    await phone.locator(".portrait").scrollIntoViewIfNeeded();
    await phone.waitForTimeout(1200);
    const b = await phone.locator(".portrait").boundingBox();
    const finger = await touch(phone, b.x + 120, b.y + 150);
    await finger.move(6, 200); // held almost still, so the page doesn't scroll
    await phone.waitForTimeout(600);
    assert.equal(await reach(phone), 150, "shows under a finger");
    await finger.release();
  },

  "id-card": async ({ browser, url }) => {
    const page = await visit(browser, url);
    const id = page.getByRole("button", { name: "Flip my ID card" });
    await id.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const { x, y, width } = await id.boundingBox();
    await page.mouse.move(x + 120, y + 200);
    await page.mouse.down();
    await page.mouse.move(x + 260, y + 150, { steps: 10 });
    await page.waitForTimeout(100);
    const held = await id.boundingBox();
    const moved = held.x + held.width / 2 - (x + width / 2); // tilting widens the box
    assert.ok(moved > 30, `follows the hand: ${moved}`);
    await page.mouse.up();
    assert.equal(await id.getAttribute("aria-pressed"), "false", "a drag is no flip");
    await id.press("Enter");
    assert.equal(await id.getAttribute("aria-pressed"), "true");
  },
});

const wanted = process.argv.slice(2);
const unknown = wanted.filter((name) => !checks[name]);
if (unknown.length) throw new Error(`No such check: ${unknown.join(", ")}`);
const names = wanted.length ? wanted : Object.keys(checks);

const server = await preview({
  preview: { port: 0, host: "127.0.0.1" },
  logLevel: "error",
});
const url = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({
  channel: "msedge",
  // Use the graphics card: drawing the blurs without it makes animations crawl.
  args: ["--enable-gpu", "--ignore-gpu-blocklist"],
});

let failed = 0;
const queue = [...names];
const worker = async () => {
  for (let name; (name = queue.shift()); ) {
    const start = Date.now();
    // Closed after the check: left open, their animations slow the next ones.
    const contexts = [];
    const own = {
      newContext: async (options) => {
        contexts.push(await browser.newContext(options));
        return contexts.at(-1);
      },
    };
    try {
      await Promise.race([
        checks[name]({ browser: own, url }),
        new Promise((_, reject) =>
          setTimeout(reject, 30_000, new Error("took over 30 s")).unref(),
        ),
      ]);
      console.log(`pass  ${name}  ${Date.now() - start} ms`);
    } catch (e) {
      failed++;
      console.log(`FAIL  ${name}\n      ${e.message.replace(/\n/g, "\n      ")}`);
    } finally {
      await Promise.all(contexts.map((c) => c.close()));
    }
  }
};
// Three at a time: more would slow the animations being checked.
await Promise.all(Array.from({ length: 3 }, worker));

await browser.close();
await server.close();
console.log(`${names.length - failed}/${names.length} browser checks passed`);
process.exit(failed ? 1 : 0);
