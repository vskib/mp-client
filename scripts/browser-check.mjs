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
  page.setDefaultTimeout(8000);
  page.problems = [];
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
};

const wanted = process.argv.slice(2);
const unknown = wanted.filter((name) => !checks[name]);
if (unknown.length) throw new Error(`No such check: ${unknown.join(", ")}`);
const names = wanted.length ? wanted : Object.keys(checks);

const server = await preview({
  preview: { port: 0, host: "127.0.0.1" },
  logLevel: "error",
});
const url = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ channel: "msedge" });

let failed = 0;
const queue = [...names];
const worker = async () => {
  for (let name; (name = queue.shift()); ) {
    try {
      await checks[name]({ browser, url });
      console.log(`pass  ${name}`);
    } catch (e) {
      failed++;
      console.log(`FAIL  ${name}\n      ${e.message.replace(/\n/g, "\n      ")}`);
    }
  }
};
// Four at a time: more would slow the animations being checked.
await Promise.all(Array.from({ length: 4 }, worker));

await browser.close();
await server.close();
console.log(`${names.length - failed}/${names.length} browser checks passed`);
process.exit(failed ? 1 : 0);
