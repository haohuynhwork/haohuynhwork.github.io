/**
 * Project media, resolved at build time from src/media/ (made by `make media`).
 * data.ts keeps plain paths like "/media/monokit/cover.webp"; this maps them to built assets.
 *
 * - *.webp: resized + converted by vite-imagetools into AVIF and WebP at several widths
 *   (never enlarged), for <Picture> srcsets.
 * - *.mp4 / *.svg: copied as-is (hashed URL).
 */
type Picture = { sources: Record<"avif" | "webp", string>; img: { src: string; w: number; h: number } };

const pictures = import.meta.glob<Picture>("/src/media/**/*.webp", {
  eager: true,
  import: "default",
  query: "?w=320;640;960;1440&format=avif;webp&withoutEnlargement&as=picture",
});
const files = import.meta.glob<string>("/src/media/**/*.{mp4,svg}", { eager: true, import: "default", query: "?url" });

const key = (path: string) => `/src${path}`;

/** Responsive sources for a raster image, or undefined for SVG/other files. */
export const picture = (path: string): Picture | undefined => pictures[key(path)];

/** URL of the full-size file: the largest WebP for images, the file itself otherwise. */
export function mediaUrl(path: string): string {
  const pic = pictures[key(path)];
  if (pic) return pic.sources.webp.split(", ").at(-1)!.split(" ")[0];
  const url = files[key(path)];
  if (!url) throw new Error(`Unknown media: ${path} (expected under src/media/)`);
  return url;
}
