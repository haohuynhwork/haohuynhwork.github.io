import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/fx";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/data";
import { type Lang, ui, useI18n } from "@/lib/i18n";

const lang = (p: { lang?: string }): Lang => (p.lang === "vi" ? "vi" : "en");
import { me } from "@/config/me";
import { pageTitle, seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$lang}/projects/")({
  head: ({ params }) =>
    seo({
      title: pageTitle(ui[lang(params)].projects.title, lang(params)),
      description:
        lang(params) === "vi"
          ? `Portfolio và dự án của ${me.fullName} (${me.shortName.vi}): ứng dụng web, hệ thống backend, công cụ nội bộ và tiện ích Linux.`
          : `Portfolio and projects by ${me.shortName.en} (${me.displayName.en}): web apps, backend systems, internal tools and Linux utilities.`,
      path: "/projects",
      lang: lang(params),
    }),
  component: Projects,
});

function Projects() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="mb-10 font-serif text-4xl sm:text-6xl">
        {t.projects.title}
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 100} className="h-full">
            <ProjectCard project={p} priority={i < 3} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
