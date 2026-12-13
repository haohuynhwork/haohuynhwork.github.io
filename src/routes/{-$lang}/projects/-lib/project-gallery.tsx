import { Picture } from "@/components/picture";
import { useEffect, useRef, useState } from "react";
import { openLightbox } from "./lightbox/lightbox";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Media } from "@/lib/data";
import { mediaUrl } from "@/lib/media";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Slides of a project's video + screenshots, with captions and thumbnail strip. */
export function ProjectGallery({
  items,
  title,
}: {
  items: Media[];
  title: string;
}) {
  const { l } = useI18n();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const on = () => setCurrent(api.selectedScrollSnap());
    on();
    api.on("select", on);
    return () => {
      api.off("select", on);
    };
  }, [api]);

  // Click a slide to see it full screen (GLightbox). Embla swallows the click
  // that ends a drag, so swiping doesn't open it.
  const open = useRef<{ destroy: () => void }>(undefined);
  useEffect(() => () => open.current?.destroy(), []);
  const zoom = (i: number) =>
    void openLightbox(
      items.map((m) => ({
        href: mediaUrl(m.src),
        type: m.type,
        title: l(m.caption),
      })),
      i,
    ).then((lb) => {
      open.current?.destroy();
      open.current = lb;
    });

  return (
    <div className="mt-10">
      <Carousel setApi={setApi} opts={{ loop: true }} className="group">
        <CarouselContent>
          {items.map((m, i) => (
            <CarouselItem key={m.src}>
              <figure>
                <button
                  type="button"
                  onClick={() => zoom(i)}
                  aria-label={`${l(m.caption)} — full screen`}
                  className="glass block w-full cursor-zoom-in overflow-hidden rounded-lg"
                >
                  {m.type === "video" ? (
                    <video
                      className="aspect-[16/10] w-full object-cover"
                      src={mediaUrl(m.src)}
                      poster={mediaUrl(m.poster)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={l(m.caption)}
                    />
                  ) : (
                    <Picture
                      className="aspect-[16/10] w-full object-cover"
                      src={m.src}
                      sizes="(min-width: 1024px) 992px, 100vw"
                      alt={`${title} — ${l(m.caption)}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  )}
                </button>
                <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                  {l(m.caption)}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="glass left-3 top-[calc(50%-1rem)] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-sm:hidden" />
        <CarouselNext className="glass right-3 top-[calc(50%-1rem)] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-sm:hidden" />
      </Carousel>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {items.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={l(m.caption)}
            aria-current={i === current}
            className={cn(
              "relative overflow-hidden rounded-md border-2 transition-all",
              i === current
                ? "border-secondary"
                : "border-transparent opacity-60 hover:opacity-100",
            )}
          >
            <Picture
              src={m.type === "video" ? m.poster : m.src}
              sizes="(min-width: 1024px) 240px, 25vw"
              alt=""
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
            {m.type === "video" && (
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-6 place-items-center rounded-full bg-black/55 text-[10px] text-white">
                  ▶
                </span>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
