import { Monitor, Moon, Palette, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BACKGROUNDS,
  type Bg,
  GRADIENTS,
  type Grad,
  THEMES,
  type Theme,
  useTextGradient,
  useTheme,
} from "@/components/fx";
import { useI18n } from "@/lib/i18n";

const THEME_ICON = { system: Monitor, light: Sun, dark: Moon };

/** Tiny previews so each option shows what it looks like. */
const BG_SWATCH: Record<Bg, string> = {
  mesh: "radial-gradient(at 0 0,#f3ac53,transparent 70%),radial-gradient(at 100% 100%,#d4621a,transparent 70%),#fef3e2",
  "bg-conic": "conic-gradient(#f3ac53,#f4a7a0,#d4621a,#f7c6a3,#f3ac53)",
  "bg-grid":
    "radial-gradient(ellipse at 50% 0,#f3ac53,transparent 70%),linear-gradient(#2a1a0e22 1px,transparent 1px) 0 0/6px 6px,linear-gradient(90deg,#2a1a0e22 1px,transparent 1px) 0 0/6px 6px,#fef3e2",
  "bg-sunset": "linear-gradient(#fef3e2,#f3ac53,#d4621a,#6b2e12)",
};
const GRAD_SWATCH: Record<Grad, string> = {
  ember: "linear-gradient(90deg,#d4621a,#f3ac53,#9a3412)",
  sunset: "linear-gradient(90deg,#f3ac53,#f4776a,#c2410c)",
  copper: "linear-gradient(90deg,#8a4a1e,#e8964f,#f9d9a8)",
  espresso: "linear-gradient(90deg,#2a1a0e,#d4621a,#f3ac53)",
  original: "linear-gradient(90deg,#d4621a,#f3ac53,#e0457b)",
};
const BG_KEY: Record<Bg, "mesh" | "conic" | "grid" | "sunset"> = {
  mesh: "mesh", "bg-conic": "conic", "bg-grid": "grid", "bg-sunset": "sunset",
};

function Swatch({ bg }: { bg: string }) {
  return <span aria-hidden className="size-4 shrink-0 rounded-sm border" style={{ background: bg }} />;
}

export function StylePicker({ bg, setBg }: { bg: Bg; setBg: (b: Bg) => void }) {
  const { t } = useI18n();
  const { grad, setGrad } = useTextGradient();
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t.style.open} title={t.style.open}>
          <Palette />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass w-60">
        <DropdownMenuLabel>{t.bg.label}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={bg} onValueChange={(v) => setBg(v as Bg)}>
          {BACKGROUNDS.map((v) => (
            <DropdownMenuRadioItem key={v} value={v} onSelect={(e) => e.preventDefault()}>
              <Swatch bg={BG_SWATCH[v]} /> {t.bg[BG_KEY[v]]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t.grad.label}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={grad} onValueChange={(v) => setGrad(v as Grad)}>
          {GRADIENTS.map((v) => (
            <DropdownMenuRadioItem key={v} value={v} onSelect={(e) => e.preventDefault()}>
              <Swatch bg={GRAD_SWATCH[v]} /> {t.grad[v]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Light / dark / auto, as its own header button. */
export function ThemePicker() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const Icon = THEME_ICON[theme];
  const label = `${t.theme.label}: ${t.theme[theme]}`;
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={label} title={label}>
          <Icon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass w-40">
        <DropdownMenuRadioGroup value={theme} onValueChange={(v) => setTheme(v as Theme)}>
          {THEMES.map((v) => {
            const I = THEME_ICON[v];
            return (
              <DropdownMenuRadioItem key={v} value={v}>
                <I /> {t.theme[v]}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
