import { Reveal } from "@/components/fx";
import { philosophy } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** All beliefs on one screen: a centered heading over a two-column grid of numbered beliefs. */
export function Philosophy() {
  const { t, l } = useI18n();
  const odd = philosophy.length % 2 === 1;
  return (
    <section
      id="philosophy"
      className="relative isolate scroll-mt-20 py-16 sm:py-24"
    >
      {/* Soft rainbow light behind the middle of the grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[min(70vw,30rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,var(--tint-rose),var(--tint-amber),var(--tint-teal),var(--tint-blue),var(--tint-violet),var(--tint-rose))] opacity-[0.12] blur-3xl [mask-image:radial-gradient(circle,#000_0%,transparent_70%)] dark:opacity-[0.2]"
      />
      <Reveal className="mb-14 text-center sm:mb-24">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          {t.home.philosophy}
        </h2>
        <p className="font-serif text-3xl sm:text-4xl">
          {t.home.philosophySub}
        </p>
      </Reveal>

      <ol className="mx-auto grid max-w-6xl gap-x-16 gap-y-16 md:grid-cols-2 md:gap-y-28">
        {philosophy.map((p, i) => (
          <li
            key={p.belief.en}
            className={cn(
              // An odd last item sits centered under the two columns.
              odd &&
                i === philosophy.length - 1 &&
                "md:col-span-2 md:mx-auto md:max-w-2xl",
            )}
          >
            <Reveal delay={(i % 2) * 100} className="flex gap-4 sm:gap-5">
              <span
                aria-hidden
                className="text-metal shrink-0 pr-1 font-serif text-3xl leading-none tabular-nums sm:text-4xl"
              >
                {pad(i + 1)}
              </span>
              <div>
                <p className="font-serif text-2xl leading-snug">
                  {l(p.belief)}
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {l(p.why)}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
