import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { THEMES, type Theme, useTheme } from "@/components/fx";
import { THEME_ICON } from "./style-picker";
import { useI18n } from "@/lib/i18n";

/** The real dropdown (Radix), lazy-loaded by ThemePicker on first hover/focus/click. */
export default function ThemeMenu() {
  const trigger = useRef<HTMLButtonElement>(null);
  // Mounted by a click on the placeholder button it replaces: keep focus on the trigger.
  useEffect(() => trigger.current?.focus(), []);
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const Icon = THEME_ICON[theme];
  const label = `${t.theme.label}: ${t.theme[theme]}`;
  return (
    <DropdownMenu modal={false} defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button
          ref={trigger}
          variant="ghost"
          size="icon"
          aria-label={label}
          title={label}
        >
          <Icon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass w-40">
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(v) => setTheme(v as Theme)}
        >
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
