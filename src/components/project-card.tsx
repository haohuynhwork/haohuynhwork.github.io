import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { onSpotlightMove } from "@/components/fx";
import { TechBadge } from "@/components/tech-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { projects } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { l } = useI18n();
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="group block h-full" onMouseMove={onSpotlightMove}>
      <Card className="glass spotlight h-full gap-4 overflow-hidden pt-0 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl">
        <div className="overflow-hidden border-b">
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="font-serif text-3xl font-normal">{project.title}</CardTitle>
            <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-secondary" />
          </div>
          <CardDescription>{l(project.summary)}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <TechBadge key={t} name={t} className="bg-background/40" />
          ))}
        </CardContent>
      </Card>
    </Link>
  );
}
