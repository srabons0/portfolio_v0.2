"use client";
import { useEffect, useRef } from "react";
import { gsap, reduced } from "@/lib/gsap";

export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reduced())
      return;
    const r = ring.current!;
    gsap.set(r, { xPercent: -50, yPercent: -50 });
    const rx = gsap.quickTo(r, "x", { duration: 0.3, ease: "power3.out" }),
      ry = gsap.quickTo(r, "y", { duration: 0.3, ease: "power3.out" });
    const mv = (e: MouseEvent) => {
      gsap.set(r, { opacity: 1 });
      rx(e.clientX);
      ry(e.clientY);
      const hot = (e.target as HTMLElement).closest(
        "a,button,input,textarea,article",
      );
      gsap.to(r, {
        scale: hot ? 2 : 1,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    addEventListener("mousemove", mv, { passive: true });
    return () => removeEventListener("mousemove", mv);
  }, []);
  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[130] h-8 w-8 rounded-full border border-white/70 opacity-0 mix-blend-difference"
    />
  );
}
