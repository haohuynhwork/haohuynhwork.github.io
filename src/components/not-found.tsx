import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

/** Shown for unknown URLs (root notFoundComponent) and prerendered as 404.html (/404 route). */
export function PageNotFound() {
  const { t, params } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-serif text-5xl">{t.projects.pageNotFound}</h1>
      <Button className="mt-6" asChild>
        <Link to="/{-$lang}" params={params}>
          {t.nav.home}
        </Link>
      </Button>
    </div>
  );
}
