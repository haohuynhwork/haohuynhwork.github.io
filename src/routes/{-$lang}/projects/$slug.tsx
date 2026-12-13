import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectGallery } from "./-lib/project-gallery";
import { Picture } from "@/components/picture";
import { TechBadge } from "@/components/tech-badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { type Localized, useI18n } from "@/lib/i18n";
import { picture } from "@/lib/media";
import { pageTitle, seo } from "@/lib/seo";

/** Optional on a project; typed here because no live project may have it (TS would infer it away). */
type Highlight = { title: Localized; text: Localized };

export const Route = createFileRoute("/{-$lang}/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: p, params }) =>
    p
      ? seo({
          title: pageTitle(p.title, params.lang === "vi" ? "vi" : "en"),
          description: p.description[params.lang === "vi" ? "vi" : "en"],
          path: `/projects/${params.slug}`,
          lang: params.lang === "vi" ? "vi" : "en",
          // Raster covers make good previews; SVG placeholders don't (social sites ignore SVG).
          image: picture(p.cover)?.img.src,
        })
      : {
          meta: [
            {
              title: pageTitle("Not found", params.lang === "vi" ? "vi" : "en"),
            },
          ],
        },
  component: ProjectPage,
  notFoundComponent: NotFound,
});

function NotFound() {
  const { t, params } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-serif text-5xl">{t.projects.notFound}</h1>
      <Button className="mt-6" asChild>
        <Link to="/{-$lang}/projects" params={params}>
          {t.projects.back}
        </Link>
      </Button>
    </div>
  );
}

function ProjectPage() {
  const p = Route.useLoaderData();
  const highlights = (p as { highlights?: Highlight[] }).highlights;
  const { t, l, params } = useI18n();
  const isClient = "client" in p && p.client;
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Button variant="ghost" size="sm" className="-ml-3 mb-8" asChild>
        <Link to="/{-$lang}/projects" params={params}>
          <ArrowLeft /> {t.projects.allWork}
        </Link>
      </Button>
      <p className="text-sm text-muted-foreground">{p.year}</p>
      <h1 className="text-gradient mt-2 font-serif text-5xl sm:text-7xl">
        {p.title}
      </h1>
      {isClient ? null : p.gallery.length > 0 ? (
        <ProjectGallery items={p.gallery} title={p.title} />
      ) : (
        <Picture
          src={p.cover}
          sizes="(min-width: 1024px) 992px, 100vw"
          alt={`${p.title} screenshot`}
          className="mt-10 aspect-[16/10] w-full rounded-xl object-cover"
        />
      )}
      {!isClient && p.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <TechBadge key={t} name={t} className="glass py-1" />
          ))}
        </div>
      )}
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
        {l(p.description)}
      </p>
      {highlights && highlights.length > 0 && (
        <ul className="mt-10 space-y-3">
          {highlights.map((h) => (
            <li key={h.title.en} className="flex gap-3 leading-relaxed">
              <span
                aria-hidden
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
              />
              <span className="text-muted-foreground">
                <strong className="font-medium text-foreground">
                  {l(h.title)}.
                </strong>{" "}
                {l(h.text)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        {"demo" in p && p.demo && (
          <Button size="lg" asChild>
            <a href={p.demo}>
              {t.projects.tryIt} <ArrowRight />
            </a>
          </Button>
        )}
        {p.href && (
          <Button
            size="lg"
            variant={"demo" in p && p.demo ? "outline" : "default"}
            asChild
          >
            <a href={p.href} target="_blank" rel="noreferrer">
              {t.projects.visit} <ArrowUpRight />
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}
