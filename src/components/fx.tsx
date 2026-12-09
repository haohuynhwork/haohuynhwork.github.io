import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Theme = "system" | "light" | "dark";
export const THEMES: Theme[] = ["system", "light", "dark"];

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const v = localStorage.getItem("theme") as Theme | null;
      return v && THEMES.includes(v) ? v : "system";
    } catch { return "system"; }
  });
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.classList.toggle("dark", theme === "dark" || (theme === "system" && mq.matches));
    apply();
    try { localStorage.setItem("theme", theme); } catch {}
    if (theme !== "system") return;
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  return { theme, setTheme };
}

export function Aurora() {
  return <div aria-hidden className={cn("bg-grid", "pointer-events-none fixed inset-0 -z-10 overflow-hidden")} />;
}

/** Fade-up on scroll into view. `intro`: for above-the-fold content, animate on mount instead. */
export function Reveal({ children, delay = 0, className, intro = false }: { children: ReactNode; delay?: number; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || intro) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [intro]);
  return (
    <div ref={ref} className={cn(intro ? "intro" : "reveal", className)} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

export function onSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
