import { ArrowUpRight, Rocket } from "lucide-react";

import { Planet } from "@/components/cosmos/Planet";
import { Reveal } from "@/components/cosmos/Reveal";
import { projects, projectsEmptyMessage } from "@/content/portfolio";

import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="05 · Launch pad" title="My Creative Universe">
      {projects.length === 0 ? (
        <Reveal>
          <div className="glass grid items-center gap-10 rounded-3xl p-8 sm:p-12 md:grid-cols-[auto_minmax(0,1fr)]">
            <div aria-hidden="true" className="relative mx-auto size-44">
              <Planet tone="blue" float="slow" className="absolute inset-9" />
              <div className="orbit-path absolute inset-0">
                <span className="bg-cosmic glow absolute left-1/2 top-0 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-primary-foreground">
                  <Rocket className="size-4 rotate-45" />
                </span>
              </div>
              <div className="absolute inset-0 rounded-full border border-dashed border-glass-border" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">Preparing for launch</p>
              <p className="mt-4 font-display text-xl font-semibold leading-relaxed sm:text-2xl">
                {projectsEmptyMessage}
              </p>
            </div>
          </div>
        </Reveal>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.title}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <article className="glass card-hover flex h-full flex-col rounded-3xl p-7">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-3 grow leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-accent px-3 py-1 text-xs font-medium">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                      View project <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
