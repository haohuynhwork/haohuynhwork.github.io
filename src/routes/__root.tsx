import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Languages, Menu, X } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Aurora } from "@/components/fx";
import { Logo } from "./-lib/logo";
import { SocialLinks } from "./-lib/social-links";
import { ThemePicker } from "./-lib/style-picker";
import { me } from "@/config/me";
import { profile } from "@/lib/data";
import { I18nProvider, LANG_LABEL, LANG_NAME, LANGS, useI18n } from "@/lib/i18n";

// Dev only: TanStack Devtools with the router panel; dropped from production builds
const Devtools = import.meta.env.DEV
  ? lazy(async () => {
      const [{ TanStackDevtools }, { TanStackRouterDevtoolsPanel }] = await Promise.all([
        import("@tanstack/react-devtools"),
        import("@tanstack/react-router-devtools"),
      ]);
      return {
        default: () => (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[{ name: "TanStack Router", render: <TanStackRouterDevtoolsPanel /> }]}
          />
        ),
      };
    })
  : () => null;

const YEAR = new Date().getFullYear();

export const Route = createRootRoute({
  component: () => (
    <I18nProvider>
      <RootLayout />
    </I18nProvider>
  ),
});

function LangToggle() {
  const { lang, setLang, t } = useI18n();
  const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  return (
    <Button variant="ghost" size="sm" className="gap-1 px-2 font-medium" aria-label={`${LANG_LABEL[lang]} — ${t.lang.switch}: ${LANG_NAME[next]}`} title={LANG_NAME[next]} onClick={() => setLang(next)}>
      <Languages /> {LANG_LABEL[lang]}
    </Button>
  );
}

function RootLayout() {
  const [open, setOpen] = useState(false);
  const { t, l } = useI18n();
  // Page title from your config, e.g. "Hao Huynh — Full-stack Engineer"
  useEffect(() => {
    document.title = `${me.fullName} — ${l(profile.role)}`;
  }, [l]);
  const navLinks = (
    <>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        <Link to="/projects" activeProps={{ className: "text-secondary" }}>{t.nav.work}</Link>
      </Button>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        <a href="/#about">{t.nav.about}</a>
      </Button>
      <Button variant="ghost" size="sm" className="justify-start" asChild>
        <a href="/#contact">{t.nav.contact}</a>
      </Button>
    </>
  );
  return (
    <div className="grain relative isolate flex min-h-screen flex-col overflow-x-clip">
      <Aurora />
      <Suspense>
        <Devtools />
      </Suspense>
      <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
        <nav className="mx-auto flex h-14 max-w-5xl items-center gap-1 px-4">
          <Link to="/" onClick={() => setOpen(false)} className="mr-auto flex min-w-0 items-center gap-2 whitespace-nowrap font-serif text-2xl tracking-tight">
            <Logo className="size-7" />
            <span className="truncate">{me.shortName}</span>
          </Link>
          <div className="hidden items-center gap-1 sm:flex">
            {navLinks}
          </div>
          <LangToggle />
          <ThemePicker />
          <Button variant="ghost" size="icon" className="sm:hidden" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </Button>
        </nav>
        {open && (
          <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-b bg-background/97 px-4 py-3 shadow-xl dark:bg-card/97 sm:hidden animate-in fade-in slide-in-from-top-2" onClick={() => setOpen(false)}>
            {navLinks}
          </div>
        )}
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="glass border-x-0 border-b-0">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground">
          <div className="flex flex-col gap-1">
            <span>© {YEAR} {me.fullName}</span>
            <span className="text-xs opacity-80">{t.footer.built}</span>
          </div>
          <SocialLinks className="-mr-[7px]" />
        </div>
      </footer>
    </div>
  );
}
