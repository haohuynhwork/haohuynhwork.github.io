import path from "node:path";
import { devtools } from "@tanstack/devtools-vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { imagetools } from "vite-imagetools";

// Preload Inter + the Fraunces faces the hero uses so the hero text doesn't wait for
// CSS -> font discovery (and doesn't shift when the webfont swaps in).
// latin-ext (Inter + Fraunces normal) is needed for Vietnamese letters like the "ỳ" in the logo ("Hào Huỳnh"): Fontsource puts U+1EF2–1EFF there, not in the vietnamese subset.
const preloadFonts = (): Plugin => ({
  name: "preload-fonts",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: (_html, ctx) =>
      Object.keys(ctx.bundle ?? {})
        .filter((f) => /(inter-latin(?:-ext)?-wght-normal|fraunces-latin-full-(?:normal|italic)|fraunces-latin-ext-full-normal)-.*\.woff2$/.test(f))
        .map((f) => ({ tag: "link", attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${f}`, crossorigin: "" }, injectTo: "head" as const })),
  },
});

export default defineConfig({
  plugins: [devtools(), tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), tailwindcss(), imagetools(), preloadFonts()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
