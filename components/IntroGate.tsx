"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, reduced, EASE, D } from "@/lib/gsap";
import { data } from "@/lib/data";
import ParticleLayer from "./ParticleLayer";
import EnterLoader from "./EnterLoader";

export default function IntroGate({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const el = root.current!,
      b = btn.current!;
    if (reduced()) {
      gsap.from(".g-content", { opacity: 0, duration: D.m });
      b.focus({ preventScroll: true });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(".g-line", {
        yPercent: 110,
        duration: D.l,
        stagger: 0.1,
        ease: EASE,
        delay: 0.1,
      });
      gsap.from(".g-fade", {
        opacity: 0,
        y: 12,
        duration: D.m,
        stagger: 0.08,
        delay: 0.6,
        ease: EASE,
        onComplete: () => b.focus({ preventScroll: true }),
      });
      const q = gsap.utils.selector(el);
      const layers = (
        [
          [".p2", 14],
          [".p3", 30],
        ] as [string, number][]
      ).map(
        ([s, d]) =>
          [
            gsap.quickTo(q(s)[0], "x", { duration: D.l, ease: EASE }),
            gsap.quickTo(q(s)[0], "y", { duration: D.l, ease: EASE }),
            d,
          ] as const,
      );
      const mv = (e: MouseEvent) => {
        const nx = e.clientX / innerWidth - 0.5,
          ny = e.clientY / innerHeight - 0.5;
        layers.forEach(([fx, fy, d]) => {
          fx(-nx * d);
          fy(-ny * d * 0.7);
        });
      };
      el.addEventListener("mousemove", mv, { passive: true });
      const mx = gsap.quickTo(b, "x", { duration: D.s, ease: EASE }),
        my = gsap.quickTo(b, "y", { duration: D.s, ease: EASE });
      const slot = q(".g-slot")[0] as HTMLElement;
      slot.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.25);
        my((e.clientY - r.top - r.height / 2) * 0.25);
      });
      slot.addEventListener("mouseleave", () => {
        mx(0);
        my(0);
      });
    }, el);
    return () => ctx.revert();
  }, []);
  const enter = () => {
    gsap.to(".g-info", { opacity: 0.25, duration: D.m, ease: EASE });
    gsap.to(btn.current, {
      scale: 0.9,
      opacity: 0,
      duration: D.s,
      ease: EASE,
      onComplete: () => setLoading(true),
    });
  };
  const press = (s: number) =>
    gsap.to(btn.current, {
      scale: s,
      duration: 0.15,
      ease: EASE,
      overwrite: "auto",
    });
  return (
    <div ref={root}>
      <div className="g-fx absolute inset-0 overflow-hidden">
        <div
          className="p2 absolute -inset-[6%] opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="p3 absolute inset-0">
          <ParticleLayer />
        </div>
      </div>
      <div className="g-content absolute inset-0 flex flex-col items-center justify-center px-5 py-8 text-center">
        <div className="g-info flex flex-col items-center">
          <p className="g-fade font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
            PORTFOLIO 2026
          </p>
          <h2
            className="mt-4 font-display text-[clamp(3.5rem,13vw,10rem)] font-semibold tracking-tighter"
            aria-label={data.name}
          >
            {["Sadman", "Sakid"].map((w) => (
              <span
                key={w}
                className="block overflow-hidden pb-[0.12em] leading-[1]"
                aria-hidden
              >
                <span className="g-line block">{w}</span>
              </span>
            ))}
          </h2>
          <p className="g-fade mt-2 text-lg font-semibold md:text-2xl">
            {data.role}
          </p>
          <p className="g-fade mt-1 text-sm text-[#8a8a8a] md:text-base">
            {data.tagline}
          </p>
          <dl className="g-fade mt-8 grid w-full max-w-4xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 text-left md:grid-cols-4">
            {data.gate.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] text-[#8a8a8a]">{k}</dt>
                <dd className="mt-1 text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="g-slot g-fade mt-8 flex h-28 w-full items-center justify-center">
          {loading ? (
            <EnterLoader onDone={onReveal} />
          ) : (
            <button
              ref={btn}
              onClick={enter}
              onPointerDown={() => press(0.96)}
              onPointerUp={() => press(1)}
              onPointerLeave={() => press(1)}
              className="min-h-11 rounded-full bg-white px-10 py-4 text-lg font-semibold text-black"
            >
              Enter Portfolio
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
