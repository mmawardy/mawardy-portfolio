// Tells Bing, Yandex and other IndexNow engines about every URL in docs/sitemap.xml.
// Run after publishing:  node tools/seo/indexnow.cjs
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const key = fs.readFileSync(path.join(__dirname, "indexnow-key.txt"), "utf8").trim();
const xml = fs.readFileSync(path.join(ROOT, "docs/sitemap.xml"), "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const endpoint of ["https://www.bing.com/indexnow", "https://yandex.com/indexnow"]) fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "mawardy.space", key, keyLocation: `https://mawardy.space/${key}.txt`, urlList }),
}).then(async (r) => console.log(endpoint, r.status, urlList.length, "urls", await r.text()));
