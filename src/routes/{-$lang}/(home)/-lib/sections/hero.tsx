import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/fx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { locationOf, me } from "@/config/me";
import { profile } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Greeting } from "../greeting/greeting";
import { Wave } from "../wave/wave";

export function Hero() {
  const { t, l, params } = useI18n();
  return (
    <section className="relative isolate py-14 sm:py-28">
      {/* Full-bleed animated wave behind the hero, reaching up under the header */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-14 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      >
        <Wave />
      </div>
      <Reveal intro>
        <Badge variant="outline" className="glass mb-6 gap-1.5 py-1">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          <MapPin className="size-3" />
          <span className="hidden sm:inline">{locationOf(l)}</span>
          <span className="sm:hidden">{locationOf(l, true)}</span>
        </Badge>
      </Reveal>
      {me.nickname && (
        <Reveal intro delay={50}>
          <Greeting>
            {t.hero.greeting}{" "}
            <span className="font-medium text-foreground">{me.nickname}</span>
          </Greeting>
        </Reveal>
      )}
      <Reveal intro delay={100}>
        <h1 className="max-w-3xl text-balance font-serif text-4xl leading-[1.05] tracking-tight min-[400px]:text-5xl sm:text-7xl">
          <span className="sr-only">{me.fullName}, </span>
          {l(profile.role)}. <br />
          <em className="text-gradient pr-2">{l(profile.tagline)}</em>
        </h1>
      </Reveal>
      <Reveal intro delay={250}>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            size="lg"
            className="shadow-lg shadow-primary/40 transition-transform hover:-translate-y-0.5"
            asChild
          >
            <Link to="/{-$lang}/projects" params={params}>
              {t.hero.viewWork} <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="glass" asChild>
            <a href={`mailto:${me.email}`}>
              <Mail /> {t.hero.getInTouch}
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
