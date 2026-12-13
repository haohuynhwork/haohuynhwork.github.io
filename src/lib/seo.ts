import { me } from "@/config/me";
import { type Lang, LANGS, switchLang } from "@/lib/i18n";

const site = me.website.replace(/\/$/, "");

/** Absolute URL for a site path (link-preview images must be absolute). */
export const absolute = (path: string) =>
  /^https?:\/\//.test(path) ? path : site + path;

/** Title for an inner page: "<page> - <name>". English uses the unaccented name so searches typed without accents match. */
export const pageTitle = (page: string, lang: "en" | "vi") =>
  `${page} - ${me.titleName[lang]}`;

/** <head> tags for a page: title, description, canonical URL, language alternates and link-preview tags. */
export function seo({
  title,
  description,
  path,
  lang,
  image = "/og.png",
  sitemap = true,
}: {
  title: string;
  description: string;
  /** The English path (e.g. "/projects"); the Vietnamese one gets the /vi prefix. */
  path: string;
  lang: Lang;
  /** Link-preview image (PNG/JPEG/WebP, ideally 1200x630). Defaults to the site card in public/og.png. */
  image?: string;
  /** false: scripts/sitemap.mjs leaves the page out of sitemap.xml (it can still be indexed). */
  sitemap?: boolean;
}) {
  const url = site + switchLang(path, lang);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      // Marker read by scripts/sitemap.mjs; search engines ignore it.
      ...(sitemap ? [] : [{ name: "custom-sitemap", content: "exclude" }]),
      { property: "og:type", content: "website" },
      // Site name Google and link previews show instead of the bare domain.
      { property: "og:site_name", content: me.titleName.en },
      { property: "og:locale", content: lang === "vi" ? "vi_VN" : "en_US" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: absolute(image) },
      { property: "og:image:alt", content: title },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: url },
      // Tell search engines which URL to show per language.
      ...LANGS.map((l) => ({
        rel: "alternate",
        hrefLang: l,
        href: site + switchLang(path, l),
      })),
      { rel: "alternate", hrefLang: "x-default", href: site + path },
    ],
  };
}
