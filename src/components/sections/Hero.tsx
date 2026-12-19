import { ArrowDown, Send, UserRound } from "lucide-react";

import { Planet } from "@/components/cosmos/Planet";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center px-6 pb-20 pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Planet tone="violet" ring float="slow" className="absolute right-[6%] top-[16%] size-14 sm:size-20" />
        <Planet tone="cyan" float="fast" className="absolute bottom-[14%] left-[5%] size-8 sm:size-12" />
        {[8, 22, 55, 72, 90].map((left, i) => (
          <span
            key={left}
            className="particle"
            style={{ left: `${left}%`, top: `${25 + ((i * 23) % 55)}%`, animationDelay: `${i * 1.7}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            Mission log · Earth, Milky Way
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            Hello, I'm <span className="text-cosmic">{profile.name}</span>
          </h1>
          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.subtitle.map((item) => (
              <li
                key={item}
                className="glass rounded-full px-4 py-1.5 text-sm font-medium text-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button asChild variant="cosmic" size="xl">
              <a href="#about">
                Explore My Journey
                <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#contact">
                <Send />
                Let's Connect
              </a>
            </Button>
          </div>
        </div>

        <div className="float-slow relative mx-auto aspect-square w-64 sm:w-80">
          <div aria-hidden="true" className="orbit-path absolute -inset-6 rounded-full border border-dashed border-glass-border">
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-cyan glow" />
          </div>
          <div className="bg-cosmic glow h-full w-full rounded-full p-1.5">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                fetchPriority="high"
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label="Profile photo placeholder"
                className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-full bg-card text-muted-foreground"
              >
                <UserRound className="size-20 text-primary" strokeWidth={1.2} />
                <span className="font-display text-2xl font-extrabold tracking-widest text-foreground">
                  {profile.initials}
                </span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em]">Photo coming soon</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
