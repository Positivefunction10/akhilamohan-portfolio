import { cn } from "@/lib/utils";

type PlanetProps = {
  tone?: "blue" | "violet" | "cyan";
  ring?: boolean;
  /** Tailwind size and position classes. */
  className?: string;
  float?: "slow" | "med" | "fast";
};

/** A decorative CSS planet that gently floats and rotates. */
export function Planet({ tone = "blue", ring = false, className, float }: PlanetProps) {
  return (
    <div aria-hidden="true" className={cn(float && `float-${float}`, className)}>
      <div className={cn("planet h-full w-full text-[1rem]", `planet-${tone}`, ring && "planet-ring")} />
    </div>
  );
}
