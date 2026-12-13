import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { Languages, Menu, X } from "lucide-react";
import { lazy, type ReactNode, Suspense, useRef, useState } from "react";
import { PageNotFound } from "@/components/not-found";
import { PageError } from "@/components/page-error";
import { Button } from "@/components/ui/button";
import { Aurora, useHideOnScroll } from "@/components/fx";
import {
  LogoFireworks,
  LogoFireworksStatic,
  LogoNameSprig,
} from "@/components/logo-fireworks";

/** New Year logo effects (fireworks behind the logo, swinging lì xì by the name).
 *  Off: still versions (static bursts, a hanging lì xì) show instead. */
const LOGO_FX = false;
import { cn } from "@/lib/utils";
import { Logo } from "./-lib/logo";
import { SocialLinks } from "./-lib/social-links";
import { ThemePicker } from "./-lib/style-picker";
import { me } from "@/config/me";
import { profile } from "@/lib/data";
import {
  I18nProvider,
  LANG_LABEL,
  LANG_NAME,
  LANGS,
  langOf,
  langPrefix,
  switchLang,
  useI18n,
} from "@/lib/i18n";
import styles from "@/styles.css?url";
// Preloaded so the hero text doesn't wait for CSS -> font discovery (or shift when the font swaps in).
// latin-ext is needed for Vietnamese letters like the "ỳ" in the logo: Fontsource puts U+1EF2-1EFF there.
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import interLatinExt from "@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2?url";
import frauncesLatin from "@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2?url";
import frauncesLatinItalic from "@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2?url";
import frauncesLatinExt from "@fontsource-variable/fraunces/files/fraunces-latin-ext-full-normal.woff2?url";

// Runs before first paint: applies the saved theme so nothing flashes.
// Inlined into <head> as text via toString(), so it must be self-contained: no imports or outer variables.
function boot() {
  // Trailing-slash URLs (/vi/) get GitHub Pages' 404 shell; send them to the real page (/vi).
  const l: Location = location;
  if (l.pathname.length > 1 && l.pathname.endsWith("/"))
    l.replace(l.pathname.replace(/\/+$/, "") + l.search + l.hash);
  const root = document.documentElement;
  try {
    const theme = localStorage.getItem("theme");
    if (
      !theme ||
      theme === "default" ||
      theme === "dark" ||
      (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)
    )
      root.classList.add("dark");
  } catch {}
}
const bootScript = `(${boot.toString()})()`;

// Dev only: TanStack Devtools with the router panel; dropped from production builds
const Devtools = import.meta.env.DEV
  ? lazy(async () => {
      const [{ TanStackDevtools }, { TanStackRouterDevtoolsPanel }] =
        await Promise.all([
          import("@tanstack/react-devtools"),
          import("@tanstack/react-router-devtools"),
        ]);
      return {
        default: () => (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[
              {
                name: "TanStack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        ),
      };
    })
  : () => null;

const YEAR = new Date().getFullYear();

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      // Default; pages override it (seo() in each route's head).
      { title: `${me.titleName.en} - ${profile.role.en}` },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#18181b" },
    ],
    links: [
      // Google Search shows a favicon only if it finds a raster one (a multiple of 48px); the .ico also covers old browsers.
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/icon-192.png",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: styles },
      ...[
        interLatin,
        interLatinExt,
        frauncesLatin,
        frauncesLatinItalic,
        frauncesLatinExt,
      ].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
    ],
  }),
  shellComponent: Document,
  notFoundComponent: PageNotFound,
  errorComponent: PageError,
  component: () => (
    <I18nProvider>
      <RootLayout />
    </I18nProvider>
  ),
});

function Document({ children }: { children: ReactNode }) {
  const lang = useRouterState({ select: (s) => langOf(s.location.pathname) });
  // suppressHydrationWarning: bootScript sets the dark class before React hydrates.
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function LangToggle() {
  const { lang, t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  return (
    <Button
      asChild
      variant="ghost"
      size="sm"
      className="gap-1 px-2 font-medium"
      aria-label={`${LANG_LABEL[lang]} — ${t.lang.switch}: ${LANG_NAME[next]}`}
      title={LANG_NAME[next]}
    >
      {/* A real link (not a toggle) so crawlers find the other language's pages.
          resetScroll={false}: same page in another language, so stay where the reader is. */}
      <Link
        to={switchLang(pathname, next) as never}
        hrefLang={next}
        resetScroll={false}
      >
        <Languages /> {LANG_LABEL[lang]}
      </Link>
    </Button>
  );
}

function RootLayout() {
  const [open, setOpen] = useState(false);
  const page = useRouterState({ select: (s) => s.location.pathname });
  const scrolledAway = useHideOnScroll(page);
  const headerRef = useRef<HTMLElement>(null);
  const [focusInside, setFocusInside] = useState(false);
  // Keep it on screen while the mobile menu is open or a keyboard user is inside it.
  const hideHeader = scrolledAway && !open && !focusInside;
  const { t, l, lang, params } = useI18n();
  const home = langPrefix(lang);
  const navLinks = (
    <>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        <Link
          to="/{-$lang}/projects"
          params={params}
          activeProps={{ className: "text-secondary" }}
        >
          {t.nav.work}
        </Link>
      </Button>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        {/* Router link to the home page in this language ("/" or "/vi", never "/vi/", which
            would load the 404 page); hash scrolls to the section without a reload. */}
        <Link to={(home || "/") as never} hash="about">
          {t.nav.about}
        </Link>
      </Button>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        <Link to={(home || "/") as never} hash="contact">
          {t.nav.contact}
        </Link>
      </Button>
    </>
  );
  const isHome = page === "/" || page === "/vi" || page === "/vi/";
  return (
    <div
      className={cn(
        "relative isolate flex min-h-screen flex-col overflow-x-clip",
        isHome && "grain",
      )}
    >
      {/* Decorative background on the home page only; other pages get the plain background. */}
      {isHome && (
        <>
          <Aurora hex />
          {/* Top-of-page glow: scrolls with the page (the grid behind it stays fixed). */}
          <div
            aria-hidden
            className="top-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen"
          />
        </>
      )}
      <Suspense>
        <Devtools />
      </Suspense>
      <header
        ref={headerRef}
        // Pin only for keyboard focus (Tab): a mouse click also focuses the button, but then
        // the header should keep auto-hiding.
        onFocus={(e) =>
          setFocusInside((e.target as HTMLElement).matches(":focus-visible"))
        }
        onBlur={(e) => {
          if (!headerRef.current?.contains(e.relatedTarget as Node))
            setFocusInside(false);
        }}
        className={cn(
          "glass sticky top-0 z-40 border-x-0 border-t-0 transition-[translate,box-shadow] duration-300 motion-reduce:transition-none",
          // Hidden: also drop the glass shadow, which would otherwise hang below the top edge.
          hideHeader && "-translate-y-full [box-shadow:none]",
        )}
      >
        <nav className="mx-auto flex h-14 max-w-7xl items-center gap-1 px-4">
          <Link
            to="/{-$lang}"
            params={params}
            onClick={() => setOpen(false)}
            className="mr-auto flex min-w-0 items-center gap-2 whitespace-nowrap font-serif text-2xl tracking-tight"
          >
            <span className="relative isolate">
              {LOGO_FX ? <LogoFireworks /> : <LogoFireworksStatic />}
              <Logo className="size-7" />
            </span>
            <span className="relative min-w-0">
              <span className="block truncate">{l(me.shortName)}</span>
              {!LOGO_FX && <LogoNameSprig />}
            </span>
            {/* lì xì by the name: hidden for now (<LogoLantern /> animated, <LogoLixiStatic /> still) */}
          </Link>
          <div className="hidden items-center gap-1 sm:flex">{navLinks}</div>
          <LangToggle />
          <ThemePicker />
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </nav>
        {open && (
          <div
            className="absolute inset-x-0 top-full flex flex-col gap-1 border-b bg-background/97 px-4 py-3 shadow-xl dark:bg-card/97 sm:hidden animate-in fade-in slide-in-from-top-2"
            onClick={() => setOpen(false)}
          >
            {navLinks}
          </div>
        )}
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="glass border-x-0 border-b-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground">
          <div className="flex flex-col gap-1">
            <span>
              © {YEAR} {l(me.displayName)}
            </span>
            <a
              href={`mailto:${me.email}`}
              className="text-xs opacity-80 transition-colors hover:text-foreground hover:opacity-100"
            >
              {me.email}
            </a>
          </div>
          <SocialLinks className="-mr-[7px]" />
        </div>
      </footer>
    </div>
  );
}
