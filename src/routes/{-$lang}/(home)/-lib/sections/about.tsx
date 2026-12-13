import { Reveal } from "@/components/fx";
import { Picture } from "@/components/picture";
import { me } from "@/config/me";
import { profile } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { picture } from "@/lib/media";

/** Your portrait: drop a WebP here (4:5, at least 800px wide) and it replaces the stock photo. */
const PHOTO = "/media/me/portrait.webp";
/** Until then: a free Unsplash photo (images.unsplash.com/photo-1419242902214-272b3f66ee7a,
 * Unsplash License, no credit needed), recolored to natural night colors: a deep navy sky with
 * soft patches of airglow (blue, red, teal, violet, a little gold) and a pink/cyan horizon. */
const STOCK = "/media/about/night-sky.webp";

export function About() {
  const { t, l } = useI18n();
  const hasPhoto = Boolean(picture(PHOTO));
  return (
    <section id="about" className="scroll-mt-20 py-8 sm:py-12">
      <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr] md:items-center md:gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm md:mx-0">
          <div className="relative">
            {/* Soft glow behind the photo */}
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-foreground/15 via-foreground/5 to-transparent blur-2xl"
            />
            <div className="glass overflow-hidden rounded-xl p-1.5">
              <Picture
                src={hasPhoto ? PHOTO : STOCK}
                sizes="(min-width: 1024px) 340px, (min-width: 768px) calc(40vw - 40px), min(calc(100vw - 44px), 372px)"
                alt={
                  hasPhoto
                    ? l(me.displayName)
                    : "A starry night sky with the Milky Way and a shooting star over mountains"
                }
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            {t.home.about}
          </h2>
          <p className="mb-5 text-balance font-serif text-2xl leading-snug sm:text-3xl">
            {l(profile.statement.before)}
            <em className="text-rainbow-shine pr-1">
              {l(profile.statement.em)}
            </em>
          </p>
          <div className="space-y-4">
            {profile.about.map((para) => (
              <p
                key={para.en}
                className="text-lg leading-relaxed text-muted-foreground"
              >
                {l(para)}
              </p>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.home.passions}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {profile.passions.map((p) => (
                <li
                  key={p.label.en}
                  className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                >
                  <span aria-hidden>{p.emoji}</span>
                  {l(p.label)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
