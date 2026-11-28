"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, reduced, EASE, D } from "@/lib/gsap";
import { data, type Project } from "@/lib/data";
import Badge from "./Badge";
import ProjectPanel from "./ProjectPanel";
import Reveal from "./Reveal";

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const pv = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const fine = useRef(false);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState<Project | null>(null);
  useEffect(() => {
    fine.current = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ctx = gsap.context(() => {
      if (reduced()) return;
      gsap.utils.toArray<HTMLElement>(".row").forEach((r) =>
        gsap.from(r, {
          y: 32,
          opacity: 0,
          duration: D.m,
          ease: EASE,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: r, start: "top 88%", once: true },
        }),
      );
    }, root);
    let x: ((v: number) => void) | undefined,
      y: ((v: number) => void) | undefined;
    if (fine.current && pv.current) {
      x = gsap.quickTo(pv.current, "x", { duration: D.m, ease: EASE });
      y = gsap.quickTo(pv.current, "y", { duration: D.m, ease: EASE });
    }
    const mv = (e: MouseEvent) => {
      x?.(Math.min(e.clientX + 28, innerWidth - 340));
      y?.(Math.min(e.clientY + 28, innerHeight - 220));
    };
    const hide = () => setActive(-1);
    addEventListener("mousemove", mv, { passive: true });
    addEventListener("scroll", hide, { passive: true });
    return () => {
      ctx.revert();
      removeEventListener("mousemove", mv);
      removeEventListener("scroll", hide);
    };
  }, []);
  const place = (cx: number, cy: number) => {
    if (fine.current && pv.current)
      gsap.set(pv.current, {
        x: Math.min(cx, innerWidth - 340),
        y: Math.min(cy, innerHeight - 220),
      });
  };
  const show = (i: number) => {
    if (fine.current) setActive(i);
  };
  const openProject = (p: Project, el: HTMLElement) => {
    opener.current = el;
    setActive(-1);
    setOpen(p);
  };
  return (
    <section ref={root} id="projects" className="px-5 py-32 md:px-10">
      <Reveal>
        <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
          PROJECTS
        </p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Selected projects
        </h2>
        <p className="mt-4 max-w-xl text-[#8a8a8a]">
          Two are built and live. The other three are concepts: planned, not
          built, not live.
        </p>
      </Reveal>
      <div className="mt-16 border-t border-white/10">
        {data.projects.map((p, i) => (
          <article
            key={p.slug}
            onMouseEnter={(e) => {
              place(e.clientX + 28, e.clientY + 28);
              show(i);
            }}
            onMouseLeave={() => setActive(-1)}
            onClick={(e) => {
              if (!(e.target as HTMLElement).closest("a,button"))
                openProject(p, e.currentTarget);
            }}
            className="row group/r cursor-pointer border-b border-white/10 py-10 md:py-14"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="font-mono text-xs text-[#8a8a8a]">
                ( 0{i + 1} )
              </span>
              <h3 className="font-display text-[11vw] font-bold leading-[1.1] tracking-tighter md:text-[7vw]">
                <button
                  onClick={(e) => openProject(p, e.currentTarget)}
                  onFocus={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    place(
                      innerWidth - 380,
                      Math.max(80, Math.min(r.top, innerHeight - 240)),
                    );
                    show(i);
                  }}
                  onBlur={() => setActive(-1)}
                  aria-haspopup="dialog"
                  className="text-left transition-colors duration-[400ms] group-hover/r:text-[#6b7392] focus-visible:text-[#6b7392]"
                >
                  {p.title}
                </button>
              </h3>
              <Badge p={p} />
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr] md:pl-16">
              <div>
                <p className="max-w-xl text-[#8a8a8a]">{p.desc}</p>
                <p className="mt-4 font-mono text-xs text-[#6aa9ff]">
                  {[...new Set(Object.values(p.stack).flat())]
                    .slice(0, 6)
                    .join(" / ")}
                </p>
              </div>
              <div className="flex flex-wrap content-start gap-3 md:justify-end">
                <button
                  onClick={(e) => openProject(p, e.currentTarget)}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm transition-colors duration-[400ms] hover:border-white/60"
                >
                  View details
                </button>
                {p.links
                  .filter(
                    (l) =>
                      l.label === "Live demo" ||
                      l.label === "Source code" ||
                      l.label === "Frontend code" ||
                      l.label === "Backend code",
                  )
                  .map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm ${l.label === "Live demo" ? "bg-white font-semibold text-black" : "border border-white/25 hover:border-white/60"}`}
                    >
                      {l.label} ↗
                    </a>
                  ))}
              </div>
            </div>
            <div className="mt-6 hidden [@media(hover:none)]:block">
              <Image
                src={p.cover}
                alt={`${p.title} preview`}
                width={1280}
                height={800}
                unoptimized
                className="h-auto w-full border border-white/10"
              />
            </div>
          </article>
        ))}
      </div>
      <div
        ref={pv}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[200px] w-[320px] overflow-hidden border border-white/10 bg-[#111] [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{
          opacity: active >= 0 ? 1 : 0,
          transition: "opacity .4s cubic-bezier(.215,.61,.355,1)",
        }}
      >
        {data.projects.map((p, i) => (
          <Image
            key={p.slug}
            src={p.cover}
            alt=""
            fill
            unoptimized
            sizes="320px"
            className="object-cover"
            style={{
              opacity: active === i ? 1 : 0,
              transition: "opacity .4s cubic-bezier(.215,.61,.355,1)",
            }}
          />
        ))}
      </div>
      {open && (
        <ProjectPanel
          p={open}
          onClose={() => {
            setOpen(null);
            opener.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </section>
  );
}
