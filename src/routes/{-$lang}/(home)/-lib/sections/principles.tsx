import { ArrowUpRight, Server, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { onSpotlightMove, Reveal } from "@/components/fx";
import { principles } from "@/lib/data";
import { langPrefix, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const principleIcons = {
  zap: Zap,
  shield: ShieldCheck,
  sparkles: Sparkles,
  server: Server,
};

/** Bento layout on md+: wide, narrow / narrow, wide. */
const span = ["md:col-span-2", "", "", "md:col-span-2"];

// 2 warm + 2 cool, checkerboarded across the 2x2 grid
const TINTS = ["tint-amber", "tint-blue", "tint-teal", "tint-rose"];

export function Principles() {
  const { t, l, lang } = useI18n();
  return (
    <section id="principles" className="scroll-mt-20 py-8 sm:py-12">
      <Reveal>
        <h2 className="mb-6 font-serif text-4xl">{t.home.principles}</h2>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {principles.map((p, i) => {
          const Icon = principleIcons[p.icon];
          const card = cn(
            TINTS[i % TINTS.length],
            "glass spotlight relative isolate flex h-full flex-col overflow-hidden rounded-lg p-6 sm:p-7",
          );
          const body = (
            <>
              {/* Big faded icon in the corner */}
              <Icon
                aria-hidden
                strokeWidth={1}
                className="pointer-events-none absolute -right-6 -bottom-6 -z-10 size-40 text-secondary/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
              />
              <span className="mb-5 grid size-11 place-items-center rounded-lg bg-secondary/10 text-secondary ring-1 ring-secondary/20">
                <Icon className="size-5" />
              </span>
              <h3 className="mb-2 flex items-start justify-between gap-2 font-serif text-2xl sm:text-3xl">
                {l(p.title)}
                {p.link && (
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" />
                )}
              </h3>
              <p className="max-w-md text-muted-foreground">{l(p.body)}</p>
            </>
          );
          return (
            <Reveal key={p.title.en} delay={i * 80} className={span[i]}>
              {p.link ? (
                <a
                  href={langPrefix(lang) + p.link}
                  onMouseMove={onSpotlightMove}
                  className={cn(
                    card,
                    "group transition-transform duration-300 hover:-translate-y-1",
                  )}
                >
                  {body}
                </a>
              ) : (
                <div
                  onMouseMove={onSpotlightMove}
                  className={cn(card, "group")}
                >
                  {body}
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
