"use client";
import { useEffect, useRef, useState } from "react";
import { reduced } from "@/lib/gsap";

const STATUS = [
  "Getting things ready",
  "Loading typefaces",
  "Loading the portrait",
  "Almost there",
  "Opening",
];
const IMG = "/images/portrait.webp";

// Progress = min(elapsed / minimum duration, real preload progress). Bar uses transform only.
export default function EnterLoader({ onDone }: { onDone: () => void }) {
  const bar = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const cb = useRef(onDone);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState("");
  useEffect(() => {
    cb.current = onDone;
  });
  useEffect(() => {
    const min = reduced() ? 800 : 2000,
      t0 = performance.now();
    const img = new Image();
    img.src = IMG;
    const tasks: Promise<unknown>[] = [
      document.fonts.ready,
      img.decode(),
      new Promise((r) =>
        document.readyState === "complete"
          ? r(0)
          : addEventListener("load", () => r(0), { once: true }),
      ),
    ];
    let real = 0,
      shown = 0,
      raf = 0,
      last = -1,
      fired = false;
    tasks.forEach((p) =>
      p
        .catch(() => {})
        .then(() => {
          real++;
        }),
    );
    const tick = () => {
      const target = Math.min(
        (performance.now() - t0) / min,
        real / tasks.length,
      );
      shown += (target - shown) * 0.12;
      if (target >= 1 && shown > 0.995) shown = 1;
      bar.current!.style.transform = `scaleX(${shown})`;
      const p = Math.round(shown * 100);
      num.current!.textContent = `${p}%`;
      setStep(Math.min(STATUS.length - 1, Math.floor(shown * STATUS.length)));
      const q = Math.floor(p / 25) * 25;
      if (q !== last) {
        last = q;
        setLive(q === 100 ? "Ready" : `Loading ${q} percent`);
      }
      if (shown === 1 && !fired) {
        fired = true;
        setTimeout(() => cb.current(), 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="flex h-28 w-[min(320px,76vw)] flex-col items-center justify-center gap-3">
      <span ref={num} className="font-mono text-4xl tabular-nums" aria-hidden>
        0%
      </span>
      <div className="h-[2px] w-full bg-white/15">
        <div
          ref={bar}
          className="h-full origin-left bg-white"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <p className="font-mono text-xs text-[#8a8a8a]" aria-hidden>
        {STATUS[step]}
      </p>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
    </div>
  );
}
