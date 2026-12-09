"use client";

import { useEffect, useRef } from "react";

/**
 * The three flowing wires from the old hero video (blue, purple, pink), drawn live behind the hero text.
 * Decorative only: no text, hidden from assistive tech, and a single still frame when the visitor
 * prefers reduced motion.
 */
const WIRES = [
  { color: "rgba(104, 134, 232, 0.75)", width: 2.6, amp: 0.085, wavelength: 0.62, speed: 0.00022, phase: 0.4 },
  { color: "rgba(176, 148, 232, 0.7)", width: 1.7, amp: 0.1, wavelength: 0.8, speed: -0.00016, phase: 2.2 },
  { color: "rgba(232, 128, 146, 0.65)", width: 1.3, amp: 0.125, wavelength: 1.15, speed: 0.00012, phase: 4.1 },
];

export function HeroWires() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      // On phones the hero is tall and the text fills it, so the wires sit in the strip under the trust boxes.
      const small = w < 640;
      const mid = small ? h - 30 : h * 0.5;
      ctx.globalAlpha = small ? 0.8 : 1;
      for (const wire of WIRES) {
        ctx.beginPath();
        ctx.lineWidth = wire.width;
        ctx.strokeStyle = wire.color;
        ctx.lineCap = "round";
        const k = (Math.PI * 2) / (w * wire.wavelength);
        const amp = small ? w * 0.05 * (wire.amp / 0.1) : h * wire.amp;
        for (let x = -10; x <= w + 10; x += 6) {
          const y = mid + Math.sin(x * k + wire.phase + t * wire.speed) * amp + Math.sin(x * k * 0.47 + t * wire.speed * 0.6) * amp * 0.5;
          if (x === -10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0);
    if (!reduced) raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    const onResize = () => {
      resize();
      draw(performance.now());
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
