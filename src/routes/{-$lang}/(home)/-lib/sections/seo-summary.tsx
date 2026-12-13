import { Reveal } from "@/components/fx";
import { useI18n } from "@/lib/i18n";

/**
 * Plain-words summary of who I am and the roles people search for. Must stay visible and
 * readable: hidden or faded keyword text is treated as spam by search engines.
 * Layout: label + summary on the left, role badges on the right, framed by hairlines
 * instead of a card so it doesn't read as one more box under the principle cards.
 */
export function SeoSummary() {
  const { t } = useI18n();
  return (
    <section
      id="summary"
      aria-labelledby="summary-title"
      className="scroll-mt-20 py-4 sm:py-6"
    >
      <Reveal className="grid gap-5 border-y border-border/60 py-7 md:grid-cols-[2fr_3fr] md:items-center md:gap-10 md:py-8">
        <div>
          <h2
            id="summary-title"
            className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-secondary"
          >
            {t.home.seoTitle}
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {t.home.seoText}
          </p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {t.home.seoRoles.map((r) => (
            <li
              key={r}
              className="rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-sm text-foreground/80"
            >
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
