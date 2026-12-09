import { useEffect, useState } from "react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Media } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Slides of a project's video + screenshots, with captions and thumbnail strip. */
export function ProjectGallery({ items, title }: { items: Media[]; title: string }) {
  const { l } = useI18n();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const on = () => setCurrent(api.selectedScrollSnap());
    on();
    api.on("select", on);
    return () => { api.off("select", on); };
  }, [api]);

  return (
    <div className="mt-10">
      <Carousel setApi={setApi} opts={{ loop: true }} className="group">
        <CarouselContent>
          {items.map((m, i) => (
            <CarouselItem key={m.src}>
              <figure>
                <div className="glass overflow-hidden rounded-lg">
                  {m.type === "video" ? (
                    <video
                      className="aspect-[16/10] w-full object-cover"
                      src={m.src}
                      poster={m.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={l(m.caption)}
                    />
                  ) : (
                    <img
                      className="aspect-[16/10] w-full object-cover"
                      src={m.src}
                      alt={`${title} — ${l(m.caption)}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  )}
                </div>
                <figcaption className="mt-3 text-center text-sm text-muted-foreground">{l(m.caption)}</figcaption>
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
              i === current ? "border-secondary" : "border-transparent opacity-60 hover:opacity-100",
            )}
          >
            <img src={m.type === "video" ? m.poster : m.src} alt="" className="aspect-[16/10] w-full object-cover" loading="lazy" />
            {m.type === "video" && (
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-6 place-items-center rounded-full bg-black/55 text-[10px] text-white">▶</span>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
