import { useEffect, useRef, useState } from "react";
import { inSeason } from "@/components/lucky-money";

/* Small fireworks bursting around the logo during the New Year / Tết window
   (or with ?lixi). Also bursts on hover. Wrap the logo: the parent must be `relative`. */

const COLORS = [
  "#fb7185",
  "#fbbf24",
  "#2dd4bf",
  "#60a5fa",
  "#a78bfa",
  "#f8c537",
];
const SIZE = 160;

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  c: string;
};

export function LogoFireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const preview = new URLSearchParams(location.search).has("lixi");
    if (!preview && !inSeason(new Date())) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const parts: P[] = [];
    const burst = (
      x = SIZE / 2 + (Math.random() - 0.5) * 70,
      y = SIZE / 2 + (Math.random() - 0.5) * 50,
    ) => {
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      const n = 22;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const s = 0.8 + Math.random() * 1.4;
        parts.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          c: Math.random() < 0.25 ? "#fff" : c,
        });
      }
    };

    let raf = 0;
    let running = false;
    const tick = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // gravity
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= 0.018;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (parts.length) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const fire = () => {
      burst();
      if (Math.random() < 0.5) setTimeout(burst, 180);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    fire();
    const id = setInterval(() => !document.hidden && fire(), 2600);
    const host = canvas.parentElement!;
    host.addEventListener("mouseenter", fire);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
      host.removeEventListener("mouseenter", fire);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ width: SIZE, height: SIZE }}
    />
  );
}

/* Seasonal decor on the logo: a lì xì swinging after the name. */
export function useSeason() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(
      new URLSearchParams(location.search).has("lixi") || inSeason(new Date()),
    );
  }, []);
  return on;
}

function MiniLixi({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 28" className={className}>
      <rect
        x=".5"
        y=".5"
        width="19"
        height="27"
        rx="2.5"
        fill="#d6262f"
        stroke="#a5161e"
      />
      <path d="M.5 3 Q10 13 19.5 3 V.5 H.5 Z" fill="#b81c24" />
      <circle cx="10" cy="10" r="3.6" fill="#f8c537" />
      <rect x="8.7" y="8.7" width="2.6" height="2.6" fill="#b81c24" />
      <path
        d="M4 21 H16 M4 24 H16"
        stroke="#f8c537"
        strokeWidth="1"
        opacity=".7"
      />
    </svg>
  );
}

/** Envelope hanging on a string after the name, swinging. */
export function LogoLantern() {
  if (!useSeason()) return null;
  return (
    <span
      aria-hidden
      className="logo-lantern pointer-events-none relative -mt-3 ml-1 flex flex-col items-center self-start"
    >
      <span className="h-3 w-px bg-[#a5161e]" />
      <MiniLixi className="w-4" />
    </span>
  );
}

/* Still fireworks: frozen bursts drawn with the animated effect's own sparks (22 round dots
   per burst, same speed, drag, gravity and fade, about 1 in 4 white), each with a short
   fading trail, placed at the logo's corners. */
function frozenSparks(steps: number, seed: number) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots: { x: number; y: number; o: number; white: boolean }[] = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const sp = 0.8 + rnd() * 1.4;
    const white = rnd() < 0.25;
    let x = 0,
      y = 0,
      vx = Math.cos(a) * sp,
      vy = Math.sin(a) * sp,
      life = 1;
    const trail: { x: number; y: number; life: number }[] = [];
    for (let k = 0; k < steps; k++) {
      x += vx;
      y += vy;
      vy += 0.03;
      vx *= 0.97;
      vy *= 0.97;
      life -= 0.018;
      trail.push({ x, y, life });
    }
    trail
      .slice(-3)
      .forEach((p, j) =>
        dots.push({ x: p.x, y: p.y, o: p.life * (0.35 + 0.3 * j), white }),
      );
  }
  return dots;
}
const SPARKS = {
  big: frozenSparks(12, 7),
  small: frozenSparks(8, 19),
  name: frozenSparks(10, 31),
};

function Sprig({
  size,
  color,
  dots,
  className,
}: {
  size: number;
  color: string;
  dots: ReturnType<typeof frozenSparks>;
  className: string;
}) {
  // viewBox in the animated canvas's px, so dots keep its 1.6px size relative to the spread
  return (
    <svg
      aria-hidden
      viewBox="-24 -24 48 48"
      width={size}
      height={size}
      className={className}
      overflow="visible"
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="1.6"
          fill={d.white ? "#fff" : color}
          opacity={d.o}
        />
      ))}
    </svg>
  );
}

/** Still version of the logo fireworks: two starbursts at the icon's corners. */
export function LogoFireworksStatic() {
  if (!useSeason()) return null;
  return (
    <>
      <Sprig
        size={34}
        color={COLORS[0]}
        dots={SPARKS.big}
        className="pointer-events-none absolute -top-4 -left-4 -z-10"
      />
      <Sprig
        size={22}
        color={COLORS[1]}
        dots={SPARKS.small}
        className="pointer-events-none absolute -right-3 -bottom-3 -z-10"
      />
    </>
  );
}

/** Starburst at the top right of the name (next to the lì xì). */
export function LogoNameSprig() {
  if (!useSeason()) return null;
  return (
    <Sprig
      size={26}
      color={COLORS[2]}
      dots={SPARKS.name}
      className="pointer-events-none absolute -top-4 -right-3 -z-10"
    />
  );
}

/** Still version of the lì xì after the name: hangs straight, no swing. */
export function LogoLixiStatic() {
  if (!useSeason()) return null;
  return (
    <span
      aria-hidden
      className="pointer-events-none relative -mt-3 ml-1 flex rotate-6 flex-col items-center self-start origin-top"
    >
      <span className="h-3 w-px bg-[#a5161e]" />
      <MiniLixi className="w-4" />
    </span>
  );
}
