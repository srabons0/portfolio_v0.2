"use client";
import { useEffect, useRef } from "react";
import { reduced } from "@/lib/gsap";

// Subtle: a few small, slow, low-opacity dots. Pauses when the tab is hidden; stops when unmounted.
export default function ParticleLayer({ count = 26 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const c = ref.current!,
      x = c.getContext("2d")!,
      dpr = Math.min(devicePixelRatio, 1.5);
    let w = 0,
      h = 0,
      raf = 0;
    const n = innerWidth < 768 ? Math.floor(count / 2) : count;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.5,
      s: Math.random() * 0.0004 + 0.0001,
      a: Math.random() * 0.2 + 0.1,
    }));
    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener("resize", size);
    const draw = () => {
      x.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.s;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        x.beginPath();
        x.fillStyle = `rgba(255,255,255,${p.a})`;
        x.arc(p.x * w, p.y * h, p.r, 0, 6.283);
        x.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const vis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) draw();
    };
    document.addEventListener("visibilitychange", vis);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [count]);
  return (
    <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
  );
}
