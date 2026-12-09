import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/fx";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/projects/")({ component: Projects });

function Projects() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="mb-10 font-serif text-4xl sm:text-6xl">{t.projects.title}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 100} className="h-full"><ProjectCard project={p} priority={i < 3} /></Reveal>)}
      </div>
    </div>
  );
}
