import { useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { solarSystem } from "@/content/portfolio";

/** An artistic interlude between sections, rather than an interactive map. */
export function SolarSystem() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="solar-system-title" className="relative mx-auto max-w-4xl px-6 py-4 text-center">
      <h2 id="solar-system-title" className="text-xl font-semibold sm:text-2xl">{solarSystem.title}</h2>
      <div
        role="img"
        aria-label={solarSystem.description}
        data-testid="solar-system"
        className="solar-system mx-auto my-8"
        data-paused={paused}
      >
        <div className="solar-center" />
        {solarSystem.planets.map((planet, i) => (
          <div
            key={planet}
            className="solar-orbit"
            data-testid={`solar-orbit-${i}`}
            style={{
              "--orbit-size": `${24 + i * 10}%`,
              "--orbit-duration": `${24 + i * 12}s`,
              "--orbit-delay": `${-i * 7 - 3}s`,
              "--orbit-angle": `${i * 137}deg`,
            } as CSSProperties}
          >
            <span className={`solar-body solar-body-${planet.toLowerCase()}`} />
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted-foreground">{solarSystem.caption}</p>
      <ul className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {solarSystem.planets.map((planet) => <li key={planet}>{planet}</li>)}
      </ul>
      <Button variant="ghost" size="sm" className="solar-motion-control mt-4" onClick={() => setPaused((value) => !value)}>
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        {paused ? solarSystem.resume : solarSystem.pause}
      </Button>
    </section>
  );
}