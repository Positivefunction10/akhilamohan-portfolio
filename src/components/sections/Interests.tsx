import { Planet } from "@/components/cosmos/Planet";
import { Reveal } from "@/components/cosmos/Reveal";
import { interests } from "@/content/portfolio";

import { Section } from "./Section";

export function Interests() {
  return (
    <Section id="interests" eyebrow="04 · Constellations" title="Beyond Technology">
      <ul className="grid gap-6 md:grid-cols-2">
        {interests.map(({ title, text, icon: Icon, planet, ring }, i) => (
          <li key={title}>
            <Reveal delay={(i % 2) * 120} className="h-full">
              <article className="glass card-hover group relative h-full overflow-hidden rounded-3xl p-8 sm:p-10">
                <Planet
                  tone={planet}
                  ring={ring}
                  className="absolute -right-6 -top-6 size-28 transition-transform duration-700 group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:scale-110"
                />
                <span aria-hidden="true" className="particle bottom-8 right-24" />
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-6 max-w-[16ch] text-2xl font-bold">{title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
