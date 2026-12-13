import { Reveal } from "@/components/fx";
import { TechBadge } from "@/components/tech-badge";
import { skillGroups } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function Skills() {
  const { t, l } = useI18n();
  return (
    <section id="skills" className="scroll-mt-20 py-8 sm:py-12">
      <Reveal>
        <h2 className="mb-6 font-serif text-4xl">{t.home.skills}</h2>
      </Reveal>
      <Reveal>
        <div className="glass divide-y divide-border/60 rounded-lg">
          {skillGroups.map((g) => (
            <div
              key={g.title.en}
              className="grid gap-3 p-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:p-5"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:pt-2">
                {l(g.title)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <TechBadge
                    key={s}
                    name={s}
                    className="gap-2 bg-background/50 px-2.5 py-1.5 text-sm [&_img]:size-4 [&_svg]:size-4 [&>span]:size-4"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
