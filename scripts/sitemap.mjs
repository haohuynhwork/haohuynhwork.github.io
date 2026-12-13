// Checks the prerendered pages' asset links, then builds sitemap.xml and robots.txt from the canonical URLs of the prerendered pages.
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("dist/client");
const urls = [];
const missing = new Set();
for (const file of await readdir(dir, { recursive: true })) {
  // 404.html is the app shell for unknown paths, not a page.
  if (!file.endsWith(".html") || file === "404.html") continue;
  const html = await readFile(path.join(dir, file), "utf8");
  // Every built asset a page points at must exist (catches client/prerender build drift).
  for (const [, asset] of html.matchAll(/["\s,](\/assets\/[^"\s,]+)/g))
    if (!existsSync(path.join(dir, asset))) missing.add(`${file}: ${asset}`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  // Pages built with seo({ sitemap: false }) are prerendered but left out.
  const excluded = /<meta name="custom-sitemap" content="exclude"/.test(html);
  if (canonical && !excluded) urls.push(canonical);
}
if (missing.size)
  throw new Error(
    `Pages reference missing assets:\n${[...missing].join("\n")}`,
  );
if (!urls.length)
  throw new Error("sitemap: no prerendered pages with a canonical URL");
urls.sort();
const site = new URL(urls[0]).origin;
// Date of the last commit, so lastmod only changes when the site does (not on every rebuild).
const lastmod = execSync("git log -1 --format=%cI").toString().trim();

await writeFile(
  path.join(dir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`,
);
await writeFile(
  path.join(dir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);
console.log(`sitemap: ${urls.length} pages`);
