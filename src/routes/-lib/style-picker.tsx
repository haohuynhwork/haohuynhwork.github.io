import { lazy, Suspense, useState } from "react";
import { createLucideIcon, Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/fx";
import { useI18n } from "@/lib/i18n";

// ◐ with the dark half filled right up to the outline (lucide's Contrast leaves a gap).
const ContrastFilled = createLucideIcon("contrast-filled", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "c" }],
  ["path", { d: "M12 22a10 10 0 0 0 0-20z", fill: "currentColor", key: "h" }],
]);

export const THEME_ICON = {
  default: ContrastFilled,
  system: Monitor,
  light: Sun,
  dark: Moon,
};

const loadMenu = () => import("./theme-menu");
const ThemeMenu = lazy(loadMenu);

/**
 * Light / dark / auto, as its own header button.
 * Renders a plain button first; the dropdown code (Radix + Floating UI, ~70 KB) is only
 * downloaded on first hover/focus/click, keeping it out of the main bundle.
 */
export function ThemePicker() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const [opened, setOpened] = useState(false);
  const Icon = THEME_ICON[theme];
  const label = `${t.theme.label}: ${t.theme[theme]}`;

  const placeholder = (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onPointerEnter={() => void loadMenu()}
      onFocus={() => void loadMenu()}
      onClick={() => setOpened(true)}
    >
      <Icon />
    </Button>
  );
  if (!opened) return placeholder;
  return (
    <Suspense fallback={placeholder}>
      <ThemeMenu />
    </Suspense>
  );
}
