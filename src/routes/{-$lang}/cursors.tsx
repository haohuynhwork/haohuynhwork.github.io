import { createFileRoute } from "@tanstack/react-router";
import cursors from "@/lib/cursors.json";
import { ui, useI18n } from "@/lib/i18n";
import { pageTitle, seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$lang}/cursors")({
  head: ({ params }) => {
    const lang = params.lang === "vi" ? "vi" : "en";
    return seo({
      title: pageTitle(ui[lang].cursors.title, lang),
      description: ui[lang].cursors.intro,
      path: "/cursors",
      lang,
      sitemap: false,
    });
  },
  component: CursorsPage,
});

const extra = ["auto", "none"];

function CursorsPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="mb-2 font-serif text-4xl sm:text-6xl">
        {t.cursors.title}
      </h1>
      <p className="mb-10 text-muted-foreground">{t.cursors.intro}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {[...cursors, ...extra].map((c) => (
          <div
            key={c}
            style={{ cursor: `var(--cur-${c}, ${c})` }}
            className="glass flex h-24 items-center justify-center rounded-lg font-mono text-sm"
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}
