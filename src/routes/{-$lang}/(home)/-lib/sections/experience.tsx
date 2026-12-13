import { Reveal } from "@/components/fx";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function Experience() {
  const { t, l } = useI18n();
  return (
    <section id="experience" className="scroll-mt-20 py-8 sm:py-12">
      <Reveal>
        <h2 className="mb-6 font-serif text-4xl">{t.home.experience}</h2>
      </Reveal>
      <Reveal>
        <ol className="glass divide-y divide-border/60 rounded-lg">
          {experience.map((e) => (
            <li
              key={e.company}
              className="grid gap-1 p-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:p-5"
            >
              <span className="text-sm text-muted-foreground tabular-nums sm:pt-0.5">
                {e.from === e.to ? e.from : `${e.from} — ${e.to ?? t.now}`}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  {e.company}
                  {!e.to && (
                    <Badge variant="outline" className="gap-1.5">
                      <span className="size-1.5 rounded-full bg-green-500" />
                      {t.now}
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{l(e.role)}</div>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
