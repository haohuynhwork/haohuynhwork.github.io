import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { onSpotlightMove } from "@/components/fx";
import { Picture } from "@/components/picture";
import { TechBadge } from "@/components/tech-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { projects } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: (typeof projects)[number];
  priority?: boolean;
}) {
  const { l, params } = useI18n();
  const isClient = "client" in project && project.client;
  return (
    <Link
      to="/{-$lang}/projects/$slug"
      params={{ ...params, slug: project.slug }}
      className="group block h-full"
      onMouseMove={onSpotlightMove}
    >
      <Card className="glass spotlight h-full gap-4 overflow-hidden pt-0 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl">
        {isClient ? (
          <div className="pt-2" />
        ) : (
          <div className="overflow-hidden border-b">
            <Picture
              src={project.cover}
              sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
              width={960}
              height={600}
              alt={`${project.title} screenshot`}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="font-serif text-3xl font-normal">
              {project.title}
            </CardTitle>
            <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-secondary" />
          </div>
          <CardDescription>{l(project.summary)}</CardDescription>
        </CardHeader>
        {!isClient && project.tags.length > 0 && (
          <CardContent className="mt-auto flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <TechBadge key={t} name={t} className="bg-background/40" />
            ))}
          </CardContent>
        )}
      </Card>
    </Link>
  );
}
