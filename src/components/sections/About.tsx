import { Reveal } from "@/components/cosmos/Reveal";
import { aboutParagraphs, aboutPillars } from "@/content/portfolio";

import { Section } from "./Section";

export function About() {
  const [lead, ...rest] = aboutParagraphs;
  return (
    <Section id="about" eyebrow="01 · Origin story" title="A Little About Me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Reveal className="glass rounded-3xl p-8 sm:p-10">
          <p className="font-display text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
            {lead}
          </p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 self-start">
          {aboutPillars.map(({ label, icon: Icon }, i) => (
            <li key={label}>
              <Reveal delay={i * 100} className="h-full">
                <div className="glass card-hover flex h-full flex-col items-center gap-4 rounded-3xl p-6 text-center">
                  <span className="bg-cosmic glow flex size-14 items-center justify-center rounded-2xl text-primary-foreground">
                    <Icon className="size-7" strokeWidth={1.6} />
                  </span>
                  <span className="font-display font-semibold">{label}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
