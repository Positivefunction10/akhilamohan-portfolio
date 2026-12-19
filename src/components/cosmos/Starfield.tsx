import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; phase: number; speed: number; drift: number };
type Shooter = { x: number; y: number; vx: number; vy: number; life: number };

/** Fixed full-screen canvas of slowly drifting, twinkling stars with an occasional shooting star. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let nextShooter = performance.now() + 5000;
    let color = "white";
    let width = 0;
    let height = 0;
    let frame = 0;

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
      const count = Math.min(220, Math.round((width * height) / 7000));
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
        ctx.globalAlpha = reduced ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(s.phase + t * s.speed));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (shooter) {
        const tail = 14;
        const grad = ctx.createLinearGradient(
          shooter.x,
          shooter.y,
          shooter.x - shooter.vx * tail,
          shooter.y - shooter.vy * tail,
        );
        grad.addColorStop(0, color);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.min(1, shooter.life / 20);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shooter.x, shooter.y);
        ctx.lineTo(shooter.x - shooter.vx * tail, shooter.y - shooter.vy * tail);
        ctx.stroke();
        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.life -= 1;
        if (shooter.life <= 0) shooter = null;
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (!shooter && t > nextShooter) {
        shooter = {
          x: Math.random() * width * 0.7 + width * 0.2,
          y: Math.random() * height * 0.35,
          vx: -(7 + Math.random() * 4),
          vy: 3 + Math.random() * 2,
          life: 60,
        };
        nextShooter = t + 7000 + Math.random() * 8000;
      }
      draw(t);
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
      <div className="nebula nebula-1 -left-40 -top-40 h-[34rem] w-[34rem]" />
      <div className="nebula nebula-2 -right-52 top-1/3 h-[38rem] w-[38rem]" />
      <div className="nebula nebula-3 -bottom-56 left-1/4 h-[32rem] w-[32rem]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
