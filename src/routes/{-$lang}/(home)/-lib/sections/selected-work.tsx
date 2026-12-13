import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/fx";
import { ProjectCard } from "@/components/project-card";
import { pinnedProjects } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function SelectedWork() {
  const { t, params } = useI18n();
  return (
    <section className="py-8 sm:py-12">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-4xl">{t.home.selectedWork}</h2>
        <Link
          to="/{-$lang}/projects"
          params={params}
          className="text-sm text-muted-foreground hover:text-secondary"
        >
          {t.home.allProjects}
        </Link>
      </div>
      {/* Below lg: a swipeable row that snaps to each card, with the next one peeking in.
          overflow-y-hidden: cards that have not faded in yet sit 24px lower (.reveal), which would
          otherwise make the row itself scroll up and down a few pixels.
          lg and up: three cards in a row. */}
      <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overflow-y-hidden px-4 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {pinnedProjects().map((p, i) => (
          <Reveal
            key={p.slug}
            delay={i * 120}
            className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-auto"
          >
            <ProjectCard project={p} priority={i === 0} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
