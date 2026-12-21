// Writes the Arabic text of every [data-i18n] element into docs/index.html,
// so search engines read the headings and copy without running JavaScript.
// Run after changing site text:  node tools/seo/prerender-text.cjs
const path = require("path");
const fs = require("fs");
const PW = process.env.PLAYWRIGHT_CORE || "/Users/mohamedalmawardy/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core";
const { chromium } = require(PW);
const file = path.resolve(__dirname, "../../docs/index.html");
(async () => {
  const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
  const page = await browser.newPage();
  await page.goto("file://" + file);
  await page.waitForTimeout(2500);
  const texts = await page.evaluate(() => {
    const out = {};
    document.querySelectorAll("[data-i18n]").forEach((n) => { out[n.dataset.i18n] = n.textContent.trim(); });
    return out;
  });
  await browser.close();
  let html = fs.readFileSync(file, "utf8");
  let n = 0;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  html = html.replace(/(data-i18n="([^"]+)"[^>]*>)([^<]*)(<)/g, (m, open, key, old, close) => {
    if (!texts[key]) return m;
    n++;
    return open + esc(texts[key]) + close;
  });
  fs.writeFileSync(file, html);
  console.log(`filled ${n} elements`);
})();
