import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export type Theme = "system" | "light" | "dark";
export const THEMES: Theme[] = ["system", "light", "dark"];

const THEME_EVENT = "themechange";

/**
 * The saved theme (light / dark / auto). Every component using this shares it: picking a theme
 * saves it and notifies the others. Nothing is written on mount, so a component that mounts
 * later (the lazy theme menu) can't overwrite the saved choice with the "system" default.
 */
export function useTheme() {
  // Prerendered HTML can't know the saved theme; read it right after hydration, before paint.
  // `loaded` keeps the effect below from applying the "system" default before that.
  const [{ theme, loaded }, setState] = useState<{
    theme: Theme;
    loaded: boolean;
  }>({ theme: "system", loaded: false });
  useLayoutEffect(() => {
    let saved: Theme = "system";
    try {
      const v = localStorage.getItem("theme") as Theme | null;
      if (v && THEMES.includes(v)) saved = v;
    } catch {}
    setState({ theme: saved, loaded: true });
    const onChange = (e: Event) =>
      setState({ theme: (e as CustomEvent<Theme>).detail, loaded: true });
    addEventListener(THEME_EVENT, onChange);
    return () => removeEventListener(THEME_EVENT, onChange);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.classList.toggle(
        "dark",
        theme === "dark" || (theme === "system" && mq.matches),
      );
    apply();
    if (theme !== "system") return;
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme, loaded]);
  const setTheme = (next: Theme) => {
    try {
      localStorage.setItem("theme", next);
    } catch {}
    // Updates this component and every other one using the theme.
    dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  };
  return { theme, setTheme };
}

export function Aurora() {
  return (
    <div
      aria-hidden
      className={cn(
        "bg-grid",
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
      )}
    />
  );
}

/** Fade-up on scroll into view. `intro`: for above-the-fold content, animate on mount instead. */
export function Reveal({
  children,
  delay = 0,
  className,
  intro = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  intro?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || intro) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [intro]);
  return (
    <div
      ref={ref}
      className={cn(intro ? "intro" : "reveal", className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function onSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/**
 * True while the reader scrolls down past the top; false again on any scroll up.
 * `page` is the current path: on a page change (including switching language) the header shows
 * again, and scroll jumps for the next moment are ignored, because they come from the new page's
 * layout or scroll restoration, not from the reader.
 */
export function useHideOnScroll(page: string) {
  const [state, setState] = useState({ page, hidden: false });
  useEffect(() => {
    let last = scrollY;
    const settleUntil = performance.now() + 400;
    const onScroll = () => {
      const y = scrollY;
      if (performance.now() < settleUntil) {
        last = y;
        return;
      }
      if (y < 80) setState({ page, hidden: false }); // always show near the top
      else if (Math.abs(y - last) > 6) setState({ page, hidden: y > last }); // ignore jitters
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [page]);
  // A state from the previous page doesn't count: shown until the reader scrolls on this one.
  return state.page === page && state.hidden;
}
