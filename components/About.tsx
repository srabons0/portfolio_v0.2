"use client";
import { useEffect, useRef } from "react";
import { gsap, reduced } from "@/lib/gsap";
import { data } from "@/lib/data";

const techCount = Object.values(data.skills).flat().length;
const stats: [number, string][] = [
  [
    data.projects.filter((p) => p.status === "live").length,
    "Full-stack projects, live",
  ],
  [techCount, "Technologies used"],
  [data.deployTargets, "Deploy platforms (Vercel, Netlify)"],
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".w",
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-p",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>(".count").forEach((el) => {
        const to = Number(el.dataset.to),
          o = { v: 0 };
        gsap.to(o, {
          v: to,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="about" className="px-5 py-32 md:px-10 md:py-48">
      <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">ABOUT</p>
      <p className="about-p mt-10 max-w-6xl text-[28px] leading-[1.15] tracking-tight md:text-[44px]">
        {data.about.split(" ").map((w, i) => (
          <span key={i} className="w mr-[.25em] inline-block">
            {w}
          </span>
        ))}
      </p>
      <div className="mt-12 flex flex-wrap items-center gap-3">
        {data.chips.map((c) => (
          <span
            key={c}
            className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-[#8a8a8a]"
          >
            {c}
          </span>
        ))}
        <a
          href="/resume.pdf"
          download
          className="ml-2 text-sm text-[#6aa9ff] underline underline-offset-4"
        >
          Download Resume ↓
        </a>
      </div>
      <div className="mt-24 grid border-y border-white/10 md:grid-cols-3">
        {stats.map(([n, l]) => (
          <div
            key={l}
            className="border-b border-white/10 py-10 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
          >
            <span
              className="count font-display text-7xl font-bold tabular-nums md:text-8xl"
              data-to={n}
            >
              {n}
            </span>
            <p className="mt-3 text-sm text-[#8a8a8a]">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
