import { me } from "@/config/me";
import { langOf, langPrefix, ui } from "@/lib/i18n";

/**
 * Root errorComponent: replaces TanStack's default "Something went wrong! Show Error" screen,
 * which Google once indexed as a page title. `noindex` keeps any error render out of search
 * results (React hoists <title>/<meta> into <head>). It may render outside I18nProvider, so it
 * reads `ui` directly with the language taken from the URL instead of calling useI18n.
 */
export function PageError() {
  const lang =
    typeof window === "undefined" ? "en" : langOf(window.location.pathname);
  const t = ui[lang].error;
  return (
    <div lang={lang} className="mx-auto max-w-3xl px-4 py-24 text-center">
      <title>{`${me.titleName[lang]} - Error`}</title>
      <meta name="robots" content="noindex" />
      <h1 className="font-serif text-5xl">{t.title}</h1>
      <p className="mt-3 text-muted-foreground">{t.body}</p>
      <a
        href={`${langPrefix(lang)}/`}
        className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        {t.home}
      </a>
    </div>
  );
}
