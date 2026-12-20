import { useState } from "react";
import { RotateCw, Sparkles, Undo2 } from "lucide-react";

import { Reveal } from "@/components/cosmos/Reveal";
import { interests } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Section } from "./Section";

const face = "flip-face glass flex h-full flex-col rounded-3xl p-8 sm:p-10";
const flipButton =
  "mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-primary";

/** One interest: the front introduces it, the back lists what she likes most about it. */
function InterestCard({ title, text, icon: Icon, details }: (typeof interests)[number]) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <article
      onClick={toggle}
      className="flip-card h-full cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className={cn("flip-inner", flipped && "is-flipped")}>
        <div className={cn(face, "flip-front")} inert={flipped}>
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
            <Icon className="size-6" strokeWidth={1.7} />
          </span>
          <h3 className="mt-6 max-w-[16ch] text-2xl font-bold">{title}</h3>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
            aria-label={`Show what interests me most in ${title}`}
            className={flipButton}
          >
            <RotateCw className="size-4" />
            Tap to flip
          </button>
        </div>

        <div className={cn(face, "flip-back")} inert={!flipped}>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">What interests me most</p>
          <p className="mt-3 font-display text-xl font-bold">{title}</p>
          <ul className="mt-5 grid gap-3">
            {details.map((item) => (
              <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 text-foreground">
                <Sparkles className="mt-1 size-4 shrink-0 text-primary" />
                <span className="min-w-0 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
            aria-label={`Flip the ${title} card back`}
            className={flipButton}
          >
            <Undo2 className="size-4" />
            Flip back
          </button>
        </div>
      </div>
    </article>
  );
}

export function Interests() {
  return (
    <Section id="interests" eyebrow="04 · Constellations" title="Beyond Technology">
      <ul className="grid gap-6 md:grid-cols-2">
        {interests.map((interest, i) => (
          <li key={interest.title}>
            <Reveal delay={(i % 2) * 120} className="h-full">
              <InterestCard {...interest} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
