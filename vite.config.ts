import path from "node:path";
import { devtools } from "@tanstack/devtools-vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

export default defineConfig({
  plugins: [
    devtools(),
    // Static site: every page is prerendered to HTML at build time (no server at runtime).
    // Pages are written as /cursors.html etc. (not /cursors/index.html) so GitHub Pages serves
    // /cursors directly instead of redirecting to /cursors/.
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: false,
        // Skip in-page anchors (/#about) and trailing-slash duplicates (/projects/).
        filter: ({ path }) =>
          !path.includes("#") && (path === "/" || !path.endsWith("/")),
      },
      // Sitemap + robots.txt come from scripts/sitemap.mjs (skips /404, anchors and duplicates).
      sitemap: { enabled: false },
      // Not linked from anywhere, so the crawler wouldn't find it.
      pages: [{ path: "/cursors" }],
      // 404.html, which GitHub Pages serves for unknown paths: the bare app shell, so the router
      // renders the right "not found" page in the browser. maskPath differs from "/" only so the prerender doesn't skip the home page as already seen.
      spa: {
        enabled: true,
        maskPath: "/?shell",
        prerender: { outputPath: "/404", crawlLinks: false },
      },
    }),
    react(),
    tailwindcss(),
    imagetools(),
  ],
  // Hash-only asset names: identical files (e.g. two copies of the same screenshot) are stored once,
  // and the client and prerender builds can pick different names for them. The prerendered HTML
  // then points at a file the client build never wrote. Content hashes are the same in both.
  build: {
    rollupOptions: { output: { assetFileNames: "assets/[hash][extname]" } },
  },
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
