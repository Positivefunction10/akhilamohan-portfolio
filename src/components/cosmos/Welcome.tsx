import { useEffect, useState, type CSSProperties } from "react";
import { Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Planet } from "./Planet";
import { SpaceCat } from "./SpaceCat";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** The opening screen: a greeting, the space cat and a button into the portfolio. */
export function Welcome() {
  const [state, setState] = useState<"open" | "leaving" | "gone">("open");

  useEffect(() => {
    if (state === "gone") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state]);

  useEffect(() => {
    if (state !== "leaving") return;
    const timer = window.setTimeout(() => setState("gone"), 800);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "gone") return null;

  const enter = () => {
    window.scrollTo({ top: 0 });
    setState("leaving");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background px-6",
        state === "leaving" && "welcome-out",
      )}
      style={{ backgroundImage: "var(--space-gradient)" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="nebula nebula-1 -left-32 top-0 h-96 w-96" />
        <div className="nebula nebula-2 -right-32 bottom-0 h-[28rem] w-[28rem]" />
        <Planet tone="violet" ring float="slow" className="absolute left-[8%] top-[14%] size-16 sm:size-24" />
        <Planet tone="cyan" float="fast" className="absolute bottom-[12%] right-[10%] size-10 sm:size-16" />
        <Planet tone="blue" float="med" className="absolute right-[18%] top-[18%] size-6 sm:size-9" />
        {[12, 28, 46, 63, 81].map((left, i) => (
          <span
            key={left}
            className="particle"
            style={{ left: `${left}%`, top: `${20 + ((i * 17) % 60)}%`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <div className="welcome-in" style={delay(100)}>
          <SpaceCat className="size-40 sm:size-52" />
        </div>
        <p
          className="welcome-in mt-6 font-mono text-xs uppercase tracking-[0.35em] text-cyan sm:text-sm"
          style={delay(500)}
        >
          Welcome to My Universe
        </p>
        <p
          className="welcome-in text-cosmic mt-4 font-display text-4xl font-extrabold leading-tight sm:text-6xl"
          style={delay(900)}
        >
          {profile.name}
        </p>
        <div className="welcome-in mt-10" style={delay(1400)}>
          <Button variant="cosmic" size="xl" onClick={enter}>
            <Rocket />
            Explore My Universe
          </Button>
        </div>
      </div>
    </div>
  );
}
