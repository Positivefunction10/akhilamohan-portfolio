import { useEffect, useRef } from "react";

import universeScene from "@/assets/universe-moon.asset.json";

type Star = { x: number; y: number; r: number; phase: number; speed: number; drift: number };

/** Celestial scenery stays behind the portfolio, with clearly visible twinkling stars. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let color = "white";
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--star").trim() || "white";
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(240, Math.max(85, Math.round((width * height) / 6500)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0012 + 0.0004,
        drift: Math.random() * 0.05 + 0.01,
      }));
      draw(performance.now());
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const s of stars) {
        if (!reduced) {
          s.x -= s.drift;
          if (s.x < -2) s.x = width + 2;
        }
        ctx.globalAlpha = reduced ? 0.75 : 0.5 + 0.45 * Math.abs(Math.sin(s.phase + t * s.speed));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (t - lastTime >= 32) { draw(t); lastTime = t; }
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (!reduced && !document.hidden) frame = requestAnimationFrame(loop);
    };

    readColor();
    resize();
    start();

    const themeObserver = new MutationObserver(() => {
      readColor();
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div data-testid="space-moon" className="universe-scenery absolute right-[7%] top-[13%] size-28 sm:size-40">
        <img src={universeScene.url} alt="" width={416} height={410} fetchPriority="high" className="h-full w-full object-cover" />
      </div>
      <div data-testid="space-saturn" className="celestial-saturn" />
      <div data-testid="space-neptune" className="celestial-neptune" />
      <div data-testid="space-sun" className="celestial-sun" />
      <div className="nebula nebula-1 -left-40 top-1/3 h-72 w-[30rem]" />
      <canvas data-testid="space-stars" ref={ref} className="absolute inset-0 h-full w-full" />
      <div data-testid="space-meteor" className="shooting-star shooting-star-one" />
      <div className="shooting-star shooting-star-two" />
    </div>
  );
}
