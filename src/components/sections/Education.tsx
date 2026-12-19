import { GraduationCap, School } from "lucide-react";

import { Reveal } from "@/components/cosmos/Reveal";
import { education } from "@/content/portfolio";

import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="02 · Flight path" title="My Academic Journey">
      <div className="relative pl-10 sm:pl-16">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-3 top-0 w-px bg-linear-to-b from-primary via-violet to-transparent sm:left-6"
        />
        <Reveal className="relative">
          <span
            aria-hidden="true"
            className="bg-cosmic glow absolute -left-[2.6rem] top-8 flex size-9 items-center justify-center rounded-full text-primary-foreground sm:-left-[3.6rem]"
          >
            <GraduationCap className="size-5" />
          </span>
          <article className="glass card-hover rounded-3xl p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
              In progress · Graduating 2029
            </p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{education.degree}</h3>
            <p className="mt-2 flex items-center gap-2 text-lg text-muted-foreground">
              <School className="size-5 shrink-0 text-primary" />
              {education.college}
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              {education.details.map((d) => (
                <div key={d.label} className="rounded-2xl border border-border bg-muted/40 p-4">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {d.label}
                  </dt>
                  <dd className="mt-1.5 font-semibold text-foreground">{d.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
