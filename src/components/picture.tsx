import type { ComponentProps } from "react";
import { mediaUrl, picture } from "@/lib/media";

/**
 * <img> for a project media path ("/media/<slug>/x.webp"): serves AVIF/WebP at the width the
 * layout needs, per `sizes`. SVGs render as a plain <img>. Other props go to the <img>.
 */
export function Picture({
  src,
  sizes,
  ...img
}: Omit<ComponentProps<"img">, "src" | "srcSet"> & {
  src: string;
  sizes: string;
}) {
  const pic = picture(src);
  if (!pic) return <img src={mediaUrl(src)} {...img} />;
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={pic.sources.avif} sizes={sizes} />
      <source type="image/webp" srcSet={pic.sources.webp} sizes={sizes} />
      <img src={pic.img.src} width={pic.img.w} height={pic.img.h} {...img} />
    </picture>
  );
}
