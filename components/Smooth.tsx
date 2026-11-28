"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reduced } from "@/lib/gsap";

export default function Smooth() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const setBar = (p: number) => {
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
    };
    if (reduced()) {
      const f = () =>
        setBar(scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
      addEventListener("scroll", f);
      return () => removeEventListener("scroll", f);
    }
    const lenis = new Lenis();
    (window as any).__lenis = lenis;
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      setBar(l.progress);
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const h = a?.getAttribute("href");
      if (!a || !h || h === "#") return;
      const t = document.querySelector<HTMLElement>(h);
      if (!t) return;
      e.preventDefault();
      history.replaceState(null, "", h);
      // If a dialog/menu has paused Lenis, wait for it to resume (start() cancels any scroll in flight).
      let n = 0;
      const run = () => {
        if (lenis.isStopped && n++ < 40) requestAnimationFrame(run);
        else lenis.scrollTo(t, { duration: 1.2 });
      };
      run();
    };
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return (
    <div className="fixed right-0 top-0 z-[91] h-full w-[2px] bg-white/5">
      <div
        ref={bar}
        className="h-full origin-top bg-[#6aa9ff]"
        style={{ transform: "scaleY(0)" }}
      />
    </div>
  );
}
