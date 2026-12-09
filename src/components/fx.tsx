import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const BACKGROUNDS = ["mesh", "bg-conic", "bg-grid", "bg-sunset"] as const;
export type Bg = (typeof BACKGROUNDS)[number];

export function useBackground() {
  const [bg, setBg] = useState<Bg>(() => {
    try {
      const v = localStorage.getItem("bg") as Bg | null;
      return v && BACKGROUNDS.includes(v) ? v : "mesh";
    } catch { return "mesh"; }
  });
  useEffect(() => { try { localStorage.setItem("bg", bg); } catch {} }, [bg]);
  return { bg, setBg };
}

export const GRADIENTS = ["ember", "sunset", "copper", "espresso", "original"] as const;
export type Grad = (typeof GRADIENTS)[number];

export function useTextGradient() {
  const [grad, setGrad] = useState<Grad>(() => {
    try {
      const v = localStorage.getItem("grad") as Grad | null;
      return v && GRADIENTS.includes(v) ? v : "ember";
    } catch { return "ember"; }
  });
  useEffect(() => {
    document.documentElement.dataset.grad = grad;
    try { localStorage.setItem("grad", grad); } catch {}
  }, [grad]);
  return { grad, setGrad };
}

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

export function Aurora({ variant = "mesh" }: { variant?: Bg }) {
  return <div aria-hidden className={cn(variant, "pointer-events-none fixed inset-0 -z-10 overflow-hidden")} />;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

export function onSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
