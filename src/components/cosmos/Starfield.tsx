import { useEffect, useRef } from "react";

import universeScene from "@/assets/universe-moon.asset.json";

type Star = { x: number; y: number; r: number; phase: number; speed: number; drift: number };

/** Fixed full-screen canvas with a sparse scatter of slowly drifting, softly twinkling stars. */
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
      const count = Math.min(100, Math.round((width * height) / 17000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.3,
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
        ctx.globalAlpha = reduced ? 0.5 : 0.25 + 0.45 * Math.abs(Math.sin(s.phase + t * s.speed));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced) {
        for (let i = 0; i < 2; i++) {
          const cycle = 10500 + i * 2500;
          const elapsed = (t + i * 3700) % cycle;
          if (elapsed > 1600) continue;
          const progress = elapsed / 1600;
          const x = width * (0.25 + i * 0.25) + progress * width * 0.55;
          const y = height * (0.04 + i * 0.17) + progress * height * 0.4;
          const length = Math.min(140, width * 0.16);
          const trail = ctx.createLinearGradient(x - length, y - length * 0.65, x, y);
          trail.addColorStop(0, "transparent");
          trail.addColorStop(1, color);
          ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.8;
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x - length, y - length * 0.65);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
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
      <div className="universe-scenery absolute right-[7%] top-[13%] size-28 sm:size-40">
        <img src={universeScene.url} alt="" width={416} height={410} fetchPriority="high" className="h-full w-full object-cover" />
      </div>
      <div className="nebula nebula-1 -left-40 top-1/3 h-72 w-[30rem]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
