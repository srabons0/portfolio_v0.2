"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, reduced, EASE, D } from "@/lib/gsap";
import { data } from "@/lib/data";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const rm = reduced();
    const play = () => {
      if (rm) return;
      gsap
        .timeline({ defaults: { ease: EASE } })
        .to(".h-grad", { opacity: 1, duration: D.l })
        .to(".h-line", { yPercent: 0, duration: D.l, stagger: 0.1 }, "-=0.5")
        .to(".h-photo", { opacity: 1, yPercent: 0, duration: D.l }, "-=0.6")
        .to(
          ".h-in",
          { opacity: 1, yPercent: 0, stagger: 0.06, duration: D.m },
          "-=0.5",
        );
    };
    const ctx = gsap.context(() => {
      if (!rm) {
        gsap.set(".h-grad", { opacity: 0 });
        gsap.set(".h-line", { yPercent: 110 });
        gsap.set(".h-photo", { opacity: 0, yPercent: 6 });
        gsap.set(".h-in", { opacity: 0, yPercent: 30 });
      }
      const q = (s: string) => gsap.utils.selector(el)(s)[0];
      const fx = (
        [
          [".h-photo", 12],
          [".h-name", -22],
        ] as [string, number][]
      ).map(
        ([s, d]) =>
          [gsap.quickTo(q(s), "x", { duration: D.l, ease: EASE }), d] as const,
      );
      const mv = (e: MouseEvent) => {
        const nx = e.clientX / innerWidth - 0.5;
        fx.forEach(([f, d]) => f(nx * d));
      };
      if (!rm) el.addEventListener("mousemove", mv, { passive: true });
      el.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
        const x = gsap.quickTo(b, "x", { duration: D.s, ease: EASE }),
          y = gsap.quickTo(b, "y", { duration: D.s, ease: EASE });
        b.addEventListener("mousemove", (e) => {
          const r = b.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.25);
          y((e.clientY - r.top - r.height / 2) * 0.25);
        });
        b.addEventListener("mouseleave", () => {
          x(0);
          y(0);
        });
      });
      if (!rm)
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "+=60%",
              scrub: true,
              pin: true,
            },
          })
          .to(".h-dark", { opacity: 1 }, 0)
          .to(".h-pw", { scale: 1.04, opacity: 0.2 }, 0)
          .to(".h-nw", { yPercent: -30, opacity: 0 }, 0);
    }, el);
    if ((window as any).__intro) play();
    else window.addEventListener("intro", play, { once: true });
    return () => {
      window.removeEventListener("intro", play);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="home"
      className="relative h-[100svh] overflow-hidden bg-[#0a0a0a]"
    >
      <h1 className="sr-only">
        {data.name}, {data.role}
      </h1>
      <div
        className="h-grad absolute -inset-[4%]"
        style={{
          background:
            "linear-gradient(180deg, #DCE6F0 0%, #91A4BC 22%, #526782 48%, #25354C 78%, #080E18 100%)",
        }}
      />
      <div className="h-dark absolute inset-0 bg-[#0a0a0a] opacity-0" />
      <div
        className="h-nw absolute inset-x-0 top-[21%] z-[1] select-none text-center mix-blend-difference md:top-[12%]"
        aria-hidden
      >
        <div className="h-name font-display text-[22vw] font-bold leading-[0.95] tracking-tighter md:text-[17vw]">
          {["SADMAN", "SAKID"].map((w) => (
            <div key={w} className="-mb-[0.06em] overflow-hidden pb-[0.06em]">
              <span className="h-line outline-text block">{w}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-pw absolute inset-x-0 bottom-0 z-[2] flex origin-bottom justify-center">
        <div className="h-photo relative aspect-[1196/1448] h-[78svh] md:h-[88svh]">
          <Image
            src="/images/sadman1.png"
            alt="Portrait of Sadman Sakid in a black suit and shirt, hand on his jacket"
            fill
            priority
            unoptimized
            sizes="(max-width:768px) 80vw, 45vw"
            className="object-cover object-bottom"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 z-[3]">
        <div className="h-in pointer-events-auto absolute left-5 top-[88px] flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs md:left-10 md:top-[46%] md:text-sm">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="4" ry="9" />
            <path d="M3 12h18" />
          </svg>
          Based in {data.location}
        </div>
        <div className="absolute bottom-[96px] left-5 max-w-[80vw] text-left text-white md:bottom-auto md:left-auto md:right-10 md:top-[44%] md:max-w-xs md:text-right">
          <p className="h-in hidden text-2xl md:block" aria-hidden>
            ↘
          </p>
          <p className="h-in font-display text-2xl font-bold leading-tight md:text-4xl">
            {data.role}
          </p>
          <p className="h-in mt-2 hidden text-sm text-white/80 md:block">
            Open to full-time roles, Dhaka or remote.
          </p>
          <p className="h-in mt-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs">
            <span className="h-2 w-2 rounded-full bg-[#4caf7d]" />
            Available for work
          </p>
        </div>
        <div className="pointer-events-auto absolute bottom-6 left-5 flex flex-wrap items-center gap-3 md:left-10">
          <a
            href="/resume.pdf"
            download
            className="mag h-in rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
          >
            Download Resume
          </a>
          <a
            href="#projects"
            className="mag h-in rounded-full border border-white/70 bg-black/30 px-5 py-3 text-sm text-white"
          >
            View Projects
          </a>
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-in hidden place-items-center rounded-full border border-white/40 text-xs text-white sm:grid"
          >
            <FaGithub className=" h-11 w-11" />
          </a>
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-in hidden  place-items-center rounded-xl border border-white/40 text-xs bg-white text-black sm:grid"
          >
            <FaLinkedin className=" h-11 w-11 " />
          </a>
        </div>
        <p className="h-in absolute bottom-6 right-5 hidden text-sm text-[#c9d1e0] md:right-10 md:block">
          {data.name}
        </p>
      </div>
    </section>
  );
}
