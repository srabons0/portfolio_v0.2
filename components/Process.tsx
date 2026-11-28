"use client";
import { useEffect, useRef } from "react";
import { gsap, reduced, EASE } from "@/lib/gsap";
import { data } from "@/lib/data";

export default function Process() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".proc",
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      });
      tl.fromTo(
        ".pl-fill",
        { scale: 0 },
        { scale: 1, duration: 4, ease: "none" },
        0,
      );
      gsap.utils
        .toArray<HTMLElement>(".ps")
        .forEach((s, i) =>
          tl.fromTo(
            s,
            { opacity: 0.2, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: EASE },
            i * 1.1,
          ),
        );
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="process" className="px-5 py-32 md:px-10 md:py-40">
      <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
        PROCESS
      </p>
      <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
        How I work
      </h2>
      <div className="proc relative mt-16">
        <div
          aria-hidden
          className="absolute left-[5px] top-0 h-full w-px bg-white/10 md:hidden"
        >
          <div className="pl-fill h-full w-full origin-top bg-[#6aa9ff]" />
        </div>
        <div
          aria-hidden
          className="absolute left-0 top-[5px] hidden h-px w-full bg-white/10 md:block"
        >
          <div className="pl-fill h-full w-full origin-left bg-[#6aa9ff]" />
        </div>
        <ol className="grid gap-12 pl-8 md:grid-cols-4 md:gap-8 md:pl-0 md:pt-12">
          {data.process.map(([t, d], i) => (
            <li key={t} className="ps relative">
              <span
                aria-hidden
                className="absolute -left-[33px] top-1.5 h-[11px] w-[11px] rounded-full bg-[#6aa9ff] md:-top-[47px] md:left-0"
              />
              <span className="font-mono text-xs text-[#8a8a8a]">0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 text-sm text-[#8a8a8a]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
