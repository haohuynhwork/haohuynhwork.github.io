import { siFacebook, siGithub, siTelegram, siX } from "simple-icons";
import { me } from "@/config/me";
import { cn } from "@/lib/utils";

// LinkedIn isn't in simple-icons (trademark removal), so its path is inlined.
const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const ICONS: Record<string, string> = {
  GitHub: siGithub.path,
  LinkedIn: LINKEDIN,
  Facebook: siFacebook.path,
  Telegram: siTelegram.path,
  X: siX.path,
};

// X's glyph runs corner to corner, so it looks bigger than the round/solid logos at the same size.
/** Icon buttons for `me.links`; the label becomes the accessible name and tooltip. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Object.entries(me.links).map(([label, href]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="grid size-8 place-items-center rounded-md transition-colors hover:bg-accent hover:text-secondary"
        >
          {ICONS[label] ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className={cn(
                "size-5 fill-current",
                label === "X" && "size-[17px]",
              )}
            >
              <path d={ICONS[label]} />
            </svg>
          ) : (
            <span className="text-xs font-medium">{label}</span>
          )}
        </a>
      ))}
    </div>
  );
}
