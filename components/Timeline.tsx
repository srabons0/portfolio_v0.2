"use client";
import { useEffect, useRef } from "react";
import { gsap, reduced, EASE, D } from "@/lib/gsap";
import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Timeline() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".tl",
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
      gsap.from(".tl-b", {
        opacity: 0,
        y: 16,
        duration: D.m,
        ease: EASE,
        stagger: 0.1,
        scrollTrigger: { trigger: ".tl", start: "top 60%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section
      ref={root}
      id="experience"
      className="px-5 py-32 md:px-10 md:py-40"
    >
      <Reveal>
        <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
          EXPERIENCE AND EDUCATION
        </p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Experience &amp; education
        </h2>
      </Reveal>
      <div className="tl relative mt-16 pl-8 md:pl-12">
        <div className="absolute left-0 top-0 h-full w-px bg-white/10">
          <div className="tl-fill h-full w-full origin-top bg-[#6aa9ff]" />
        </div>
        {data.timeline.map((t) => (
          <article key={t.title} className="relative pb-20 last:pb-0">
            <span className="absolute -left-[37px] top-4 h-2.5 w-2.5 rounded-full bg-[#6aa9ff] md:-left-[53px]" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                {t.title}
              </h3>
              {t.date && (
                <span className="font-mono text-sm text-[#8a8a8a]">
                  {t.date}
                </span>
              )}
            </div>
            <p className="mt-2 font-mono text-xs text-[#6aa9ff]">{t.sub}</p>
            <ul className="mt-6 max-w-3xl space-y-3 text-[#8a8a8a]">
              {t.bullets.map((b) => (
                <li key={b} className="tl-b">
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
