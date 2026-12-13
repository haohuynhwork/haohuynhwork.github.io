import "glightbox/dist/css/glightbox.min.css";
import "./lightbox.css";

// GLightbox, same setup as monokit-starter (apps/web/src/components/lightbox).
// Here the gallery opens it directly with its items, so no link scanning.

export interface LightboxItem {
  href: string;
  type: "image" | "video";
  title?: string;
}

// Opens GLightbox on `items` at `index`; destroy the result when done.
// Loaded on first use: glightbox reads `window` as soon as it's imported.
export async function openLightbox(
  items: LightboxItem[],
  index: number,
): Promise<{ destroy: () => void }> {
  const { default: GLightbox } = await import("glightbox");
  const lightbox = GLightbox({
    elements: items.map((item) => ({
      href: item.href,
      type: item.type,
      title: item.title ?? "",
    })) as [],
    autoplayVideos: true,
  });
  lightbox.openAt(Math.max(0, index));
  return lightbox;
}
