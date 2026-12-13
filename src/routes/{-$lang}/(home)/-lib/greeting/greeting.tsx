import { type ReactNode, useRef, useState } from "react";
import "./greeting.css";

/** Greeting line whose 👋 waves while the text is hovered and always finishes its current wave after the mouse leaves. */
export function Greeting({ children }: { children: ReactNode }) {
  const hovered = useRef(false);
  const [state, setState] = useState<"intro" | "waving" | "idle">("intro");
  return (
    <p className="mb-3 text-lg text-muted-foreground sm:text-xl">
      <span
        onMouseEnter={() => {
          hovered.current = true;
          setState("waving");
        }}
        onMouseLeave={() => {
          hovered.current = false;
        }}
      >
        {children}{" "}
        <span
          className="greeting-hand"
          data-state={state}
          onAnimationIteration={() => {
            if (!hovered.current) setState("idle");
          }}
          onAnimationEnd={() => setState("idle")}
        >
          👋
        </span>
      </span>
    </p>
  );
}
