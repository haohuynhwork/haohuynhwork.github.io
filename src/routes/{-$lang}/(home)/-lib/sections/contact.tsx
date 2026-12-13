import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/fx";
import { Button } from "@/components/ui/button";
import { me, phoneDisplay, phoneHref } from "@/config/me";
import { useI18n } from "@/lib/i18n";

export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="scroll-mt-20 pt-4 pb-12 sm:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-lg bg-foreground px-4 py-12 text-center text-background dark:border dark:bg-card dark:text-foreground sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="absolute -right-20 -top-20 size-72 animate-float rounded-full bg-secondary/60 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-16 size-72 animate-float rounded-full bg-primary/50 blur-3xl [animation-delay:-3s]"
          />
          <div className="relative">
            <h2 className="font-serif text-3xl min-[400px]:text-4xl sm:text-6xl">
              {t.home.ctaBefore}
              <em className="text-gradient pr-1">{t.home.ctaEm}</em>
              {t.home.ctaAfter}
            </h2>
            <p className="mx-auto mt-4 max-w-md opacity-70">{t.home.ctaSub}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Button size="lg" className="max-w-full" asChild>
                <a href={`mailto:${me.email}`}>
                  <Mail /> <span className="truncate">{me.email}</span>
                </a>
              </Button>
              {me.showPhone && (
                <Button
                  size="lg"
                  variant="outline"
                  className="max-w-full border-background/20 bg-transparent hover:bg-background/10 dark:border-border"
                  asChild
                >
                  <a href={phoneHref}>
                    <Phone /> {phoneDisplay}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
