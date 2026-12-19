import type { ReactNode } from "react";

import { Reveal } from "@/components/cosmos/Reveal";
import { cn } from "@/lib/utils";

/** Shared frame for every section: anchor id, eyebrow label and heading. */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative px-6 py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-3 max-w-3xl text-4xl font-bold sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
