import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * A little astronaut cat. With a mouse it leans and looks toward the cursor;
 * on touch screens (and with reduced motion) it only floats gently.
 */
export function SpaceCat({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      tx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={cn("float-med", className)} data-testid="space-cat">
      <svg viewBox="0 0 220 250" role="img" aria-label="A friendly astronaut cat" className="h-full w-full overflow-visible">
        <g className="cat-body">
          {/* tail */}
          <path
            className="cat-tail"
            d="M150 205 q38 -4 34 -40"
            fill="none"
            stroke="var(--mascot-suit-shade)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* legs */}
          <rect x="78" y="208" width="24" height="30" rx="11" fill="var(--mascot-suit-shade)" />
          <rect x="118" y="208" width="24" height="30" rx="11" fill="var(--mascot-suit-shade)" />
          {/* arms */}
          <rect x="52" y="158" width="24" height="46" rx="12" fill="var(--mascot-suit-shade)" transform="rotate(18 64 160)" />
          <rect x="144" y="158" width="24" height="46" rx="12" fill="var(--mascot-suit-shade)" transform="rotate(-18 156 160)" />
          {/* suit */}
          <rect x="68" y="148" width="84" height="76" rx="30" fill="var(--mascot-suit)" />
          <rect x="90" y="170" width="40" height="26" rx="8" fill="var(--mascot-suit-shade)" />
          <circle cx="101" cy="183" r="5" fill="var(--mascot-accent)" />
          <circle cx="119" cy="183" r="5" fill="var(--mascot-blush)" />

          {/* antenna */}
          <line x1="110" y1="26" x2="110" y2="8" stroke="var(--mascot-suit-shade)" strokeWidth="4" strokeLinecap="round" />
          <circle className="cat-antenna" cx="110" cy="7" r="6" fill="var(--mascot-accent)" />

          {/* helmet */}
          <circle cx="110" cy="92" r="70" fill="var(--mascot-suit)" />
          <circle cx="110" cy="92" r="60" fill="var(--mascot-ink)" />

          <g className="cat-head">
            {/* ears */}
            <path d="M72 70 L78 38 L102 58 Z" fill="var(--mascot-fur)" />
            <path d="M148 70 L142 38 L118 58 Z" fill="var(--mascot-fur)" />
            <path d="M80 62 L82 47 L94 58 Z" fill="var(--mascot-blush)" />
            <path d="M140 62 L138 47 L126 58 Z" fill="var(--mascot-blush)" />
            {/* face */}
            <ellipse cx="110" cy="98" rx="46" ry="40" fill="var(--mascot-fur)" />
            <path d="M100 60 q10 14 20 0" fill="none" stroke="var(--mascot-fur-dark)" strokeWidth="4" strokeLinecap="round" />
            {/* eyes */}
            <g className="cat-eye">
              <ellipse cx="91" cy="94" rx="11" ry="13" fill="var(--mascot-suit)" />
              <ellipse cx="129" cy="94" rx="11" ry="13" fill="var(--mascot-suit)" />
              <g className="cat-pupil">
                <circle cx="91" cy="95" r="6.5" fill="var(--mascot-ink)" />
                <circle cx="129" cy="95" r="6.5" fill="var(--mascot-ink)" />
                <circle cx="93.5" cy="92" r="2.2" fill="var(--mascot-suit)" />
                <circle cx="131.5" cy="92" r="2.2" fill="var(--mascot-suit)" />
              </g>
            </g>
            {/* blush */}
            <ellipse cx="76" cy="112" rx="8" ry="5" fill="var(--mascot-blush)" opacity="0.7" />
            <ellipse cx="144" cy="112" rx="8" ry="5" fill="var(--mascot-blush)" opacity="0.7" />
            {/* nose and mouth */}
            <path d="M105 109 h10 l-5 6 Z" fill="var(--mascot-fur-dark)" />
            <path d="M110 115 q-7 9 -14 2 M110 115 q7 9 14 2" fill="none" stroke="var(--mascot-ink)" strokeWidth="2.5" strokeLinecap="round" />
            {/* whiskers */}
            <path d="M70 100 h-12 M71 106 l-11 4 M150 100 h12 M149 106 l11 4" stroke="var(--mascot-ink)" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* glass shine */}
          <circle cx="110" cy="92" r="60" fill="var(--mascot-glass)" />
          <path d="M68 62 q14 -24 40 -26" fill="none" stroke="var(--mascot-suit)" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}
