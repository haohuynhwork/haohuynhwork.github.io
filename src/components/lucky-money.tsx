import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/* Falling lì xì (red envelopes) around New Year's Eve and Tết.
   Click an envelope to open it. Preview any day with ?lixi in the URL. */

// [month (0-based), day] windows, inclusive. Tết 2027 is Feb 6.
const WINDOWS: [number, number, number, number][] = [
  [11, 28, 0, 3], // Dec 28 -> Jan 3
];
const TET: Record<number, string> = { 2027: "2027-02-06", 2028: "2028-01-26" };

export function inSeason(now: Date) {
  const m = now.getMonth();
  const d = now.getDate();
  for (const [m1, d1, m2, d2] of WINDOWS) {
    if ((m === m1 && d >= d1) || (m === m2 && d <= d2)) return true;
  }
  const tet = TET[now.getFullYear()];
  if (tet) {
    const diff = (now.getTime() - new Date(tet).getTime()) / 864e5;
    if (diff >= -3 && diff <= 6) return true;
  }
  return false;
}

const WISHES = {
  en: [
    "Happy New Year! 🎉",
    "Bugs-free year ahead 🐛🚫",
    "May your builds be green 💚",
    "Health, wealth & fast deploys",
    "Ship it! 🚀",
  ],
  vi: [
    "Chúc mừng năm mới! 🎉",
    "An khang thịnh vượng 🧧",
    "Vạn sự như ý ✨",
    "Tiền vô như nước 💰",
    "Code không bug 🐛🚫",
  ],
};
const AMOUNTS = [
  "10.000₫",
  "20.000₫",
  "50.000₫",
  "100.000₫",
  "200.000₫",
  "500.000₫",
];

type Env = {
  id: number;
  left: number;
  delay: number;
  dur: number;
  size: number;
  rot: number;
};

function makeEnvelopes(n: number): Env[] {
  return Array.from({ length: n }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: -Math.random() * 12, // negative: already mid-fall on load
    dur: 7 + Math.random() * 6,
    size: 28 + Math.random() * 22,
    rot: Math.random() * 40 - 20,
  }));
}

function Envelope({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 40 54" aria-hidden>
      <rect
        x="1"
        y="1"
        width="38"
        height="52"
        rx="4"
        fill="#d6262f"
        stroke="#a5161e"
      />
      <path d="M1 5 Q20 24 39 5 V1 H1 Z" fill="#b81c24" />
      <circle cx="20" cy="18" r="7" fill="#f8c537" stroke="#e0a400" />
      <rect x="17" y="15" width="6" height="6" fill="#b81c24" />
      <path
        d="M8 40 H32 M8 45 H32"
        stroke="#f8c537"
        strokeWidth="1.2"
        opacity=".7"
      />
    </svg>
  );
}

export function LuckyMoney() {
  const { lang } = useI18n();
  const [on, setOn] = useState(false);
  const [envs, setEnvs] = useState<Env[]>([]);
  const [prize, setPrize] = useState<{ wish: string; amount: string } | null>(
    null,
  );

  useEffect(() => {
    const preview = new URLSearchParams(location.search).has("lixi");
    let dismissed = false;
    try {
      dismissed = !preview && sessionStorage.getItem("lixi-off") === "1";
    } catch {}
    if ((preview || inSeason(new Date())) && !dismissed) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = innerWidth < 640;
      setEnvs(makeEnvelopes(reduced ? 6 : small ? 10 : 22));
      setOn(true);
    }
  }, []);

  if (!on) return null;

  const open = (id: number) => {
    const wishes = WISHES[lang as "en" | "vi"] ?? WISHES.en;
    setPrize({
      wish: wishes[Math.floor(Math.random() * wishes.length)],
      amount: AMOUNTS[Math.floor(Math.random() * AMOUNTS.length)],
    });
    setEnvs((e) => e.filter((x) => x.id !== id));
  };

  const close = () => {
    setOn(false);
    try {
      sessionStorage.setItem("lixi-off", "1");
    } catch {}
  };

  return (
    <>
      <div className="lixi-layer" aria-hidden={!prize}>
        {envs.map((e) => (
          <button
            key={e.id}
            type="button"
            tabIndex={-1}
            aria-label="Lì xì"
            className="lixi"
            onClick={() => open(e.id)}
            style={
              {
                left: `${e.left}%`,
                animationDelay: `${e.delay}s`,
                animationDuration: `${e.dur}s`,
                "--rot": `${e.rot}deg`,
              } as React.CSSProperties
            }
          >
            <Envelope size={e.size} />
          </button>
        ))}
      </div>

      {prize && (
        <div
          className="lixi-prize"
          role="status"
          onClick={() => setPrize(null)}
        >
          <div className="lixi-card">
            <div className="text-4xl">🧧</div>
            <div className="mt-2 font-serif text-3xl text-[#f8c537]">
              {prize.amount}
            </div>
            <div className="mt-1 text-white/90">{prize.wish}</div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={close}
        className="lixi-close"
        aria-label={
          lang === "vi" ? "Tắt hiệu ứng lì xì" : "Turn off lucky money"
        }
      >
        🧧 <X className="size-3.5" />
      </button>
    </>
  );
}
