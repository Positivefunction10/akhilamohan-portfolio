import { Reveal } from "@/components/cosmos/Reveal";
import { softSkills, technicalSkills } from "@/content/portfolio";

import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 · Toolkit" title="Skills & Technologies">
      <Reveal>
        <h3 className="text-xl font-semibold text-cyan">Technical Skills</h3>
      </Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {technicalSkills.map(({ name, note, icon: Icon }, i) => (
          <li key={name}>
            <Reveal delay={(i % 3) * 90} className="h-full">
              <div className="glass card-hover grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-6" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-semibold">{name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{note}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <h3 className="text-xl font-semibold text-violet">Soft Skills</h3>
      </Reveal>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {softSkills.map(({ name, icon: Icon }, i) => (
          <li key={name}>
            <Reveal delay={(i % 4) * 80} className="h-full">
              <div className="glass card-hover flex h-full flex-col items-center gap-3 rounded-2xl px-4 py-6 text-center">
                <Icon className="size-7 text-violet" strokeWidth={1.6} />
                <span className="font-medium">{name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
