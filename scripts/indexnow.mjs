// Submits every URL in the built sitemap to IndexNow (Bing, Yandex, Seznam, ...).
// Pass URLs or paths as arguments to submit only those:
//   pnpm indexnow /vi /projects https://haohuynh.work/subnet
// The key file lives in public/<key>.txt, so it is served at the site root.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("dist/client");
const keyFile = (await readdir("public")).find((f) =>
  /^[0-9a-f]{32}\.txt$/.test(f),
);
if (!keyFile) throw new Error("indexnow: no key file in public/");
const key = keyFile.slice(0, -4);
const sitemap = await readFile(path.join(dir, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => m[1],
);
const host = new URL(sitemapUrls[0]).host;
const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((a) => new URL(a, `https://${host}`).href)
  : sitemapUrls;

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${keyFile}`,
    urlList,
  }),
});
console.log(
  `indexnow: ${urlList.length} urls -> ${res.status} ${await res.text()}`,
);
// 200/202 are success; anything else is logged but must not fail the deploy.
