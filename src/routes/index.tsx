import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/fx";
import { Wave } from "@/components/wave";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { locationOf, me, phoneDisplay, phoneHref } from "@/config/me";
import { experience, latestProjects, profile, skillGroups } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { t, l } = useI18n();
  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="relative isolate py-14 sm:py-28">
        {/* Full-bleed animated wave behind the hero, reaching up under the header */}
        <div aria-hidden className="pointer-events-none absolute -top-14 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden">
          <Wave />
        </div>
        <Reveal><Badge variant="outline" className="glass mb-6 gap-1.5 py-1">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-green-500" /></span>
          <MapPin className="size-3" />
          <span className="hidden sm:inline">{locationOf(l)}</span>
          <span className="sm:hidden">{locationOf(l, true)}</span>
        </Badge></Reveal>
        {me.nickname && (
          <Reveal delay={50}>
            <p className="mb-3 text-lg text-muted-foreground sm:text-xl">
              {t.hero.greeting} <span className="font-medium text-foreground">{me.nickname}</span> <span className="inline-block origin-[70%_70%] animate-[wave_2.4s_ease-in-out_1]">👋</span>
            </p>
          </Reveal>
        )}
        <Reveal delay={100}><h1 className="max-w-3xl text-balance font-serif text-4xl leading-[1.05] tracking-tight min-[400px]:text-5xl sm:text-7xl">
          {l(profile.role)}. <br />
          <em className="text-gradient pr-2">{l(profile.tagline)}</em>
        </h1></Reveal>
        <Reveal delay={250}><div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" className="shadow-lg shadow-primary/40 transition-transform hover:-translate-y-0.5" asChild>
            <Link to="/projects">{t.hero.viewWork} <ArrowRight /></Link>
          </Button>
          <Button size="lg" variant="outline" className="glass" asChild>
            <a href={`mailto:${me.email}`}><Mail /> {t.hero.getInTouch}</a>
          </Button>
        </div></Reveal>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-4xl">{t.home.selectedWork}</h2>
          <Link to="/projects" className="text-sm text-muted-foreground hover:text-secondary">{t.home.allProjects}</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latestProjects(3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 120} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="about" className="grid scroll-mt-20 gap-10 py-10 sm:py-16 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="mb-4 font-serif text-4xl">{t.home.about}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{l(profile.about)}</p>
          </Reveal>
        </div>
        <Reveal delay={150} className="glass rounded-lg p-4 sm:p-6">
          <h2 className="mb-4 font-serif text-4xl">{t.home.experience}</h2>
          <ul>
            {experience.map((e, i) => (
              <li key={e.company}>
                {i > 0 && <Separator />}
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <div className="font-medium">{e.company}</div>
                    <div className="text-sm text-muted-foreground">{l(e.role)}</div>
                  </div>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{e.from} — {e.to ?? t.now}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="skills" className="scroll-mt-20 py-8 sm:py-12">
        <Reveal><h2 className="mb-6 font-serif text-4xl">{t.home.skills}</h2></Reveal>
        <Reveal><div className="glass divide-y divide-border/60 rounded-lg">
          {skillGroups.map((g) => (
            <div key={g.title.en} className="grid gap-3 p-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:pt-2">{l(g.title)}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <TechBadge key={s} name={s} className="gap-2 bg-background/50 px-2.5 py-1.5 text-sm [&_img]:size-4 [&_svg]:size-4 [&>span]:size-4" />
                ))}
              </div>
            </div>
          ))}
        </div></Reveal>
      </section>

      <section id="contact" className="scroll-mt-20 pt-4 pb-12 sm:py-16">
        <Reveal><div className="relative overflow-hidden rounded-lg bg-foreground px-4 py-12 text-center text-background dark:border dark:bg-card dark:text-foreground sm:px-12 sm:py-14">
          <div aria-hidden className="absolute -right-20 -top-20 size-72 animate-float rounded-full bg-secondary/60 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 animate-float rounded-full bg-primary/50 blur-3xl [animation-delay:-3s]" />
          <div className="relative">
          <h2 className="font-serif text-3xl min-[400px]:text-4xl sm:text-6xl">
            {t.home.ctaBefore}<em className="text-gradient pr-1">{t.home.ctaEm}</em>{t.home.ctaAfter}
          </h2>
          <p className="mx-auto mt-4 max-w-md opacity-70">{t.home.ctaSub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Button size="lg" className="max-w-full" asChild><a href={`mailto:${me.email}`}><Mail /> <span className="truncate">{me.email}</span></a></Button>
            {me.showPhone && (
              <Button size="lg" variant="outline" className="max-w-full border-background/20 bg-transparent hover:bg-background/10 dark:border-border" asChild>
                <a href={phoneHref}><Phone /> {phoneDisplay}</a>
              </Button>
            )}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-1">
            {Object.entries(me.links).map(([label, href]) => (
              <Button key={label} variant="ghost" size="sm" className="capitalize hover:bg-background/10 hover:text-primary" asChild>
                <a href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRight /></a>
              </Button>
            ))}
          </div>
          </div>
        </div></Reveal>
      </section>
    </div>
  );
}
