"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import Badge from "./Badge";

export default function ProjectPanel({
  p,
  onClose,
}: {
  p: Project;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const closing = useRef(false);
  const cb = useRef(onClose);
  useEffect(() => {
    cb.current = onClose;
  });
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    setTimeout(() => cb.current(), 400);
  }, []);
  useEffect(() => {
    lockScroll();
    const t = setTimeout(() => setShown(true), 20);
    panel.current
      ?.querySelector<HTMLElement>("[data-close]")
      ?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const els = [
        ...panel.current!.querySelectorAll<HTMLElement>(
          "a[href],button:not([disabled])",
        ),
      ];
      const first = els[0],
        last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener("keydown", key);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", key);
      unlockScroll();
    };
  }, [close]);
  const ease = "ease-[cubic-bezier(.215,.61,.355,1)]";
  const h = "font-mono text-xs text-[#8a8a8a]";
  return (
    <div className="fixed inset-0 z-[120]">
      <div
        onClick={close}
        aria-hidden
        className={`absolute inset-0 bg-black/70 transition-opacity duration-[400ms] ${ease} ${shown ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pp-title"
        data-lenis-prevent
        className={`absolute right-0 top-0 h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#0e0e0e] transition-[transform,opacity] duration-500 ${ease} motion-reduce:transform-none ${shown ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0e0e0e] px-6 py-4">
          <Badge p={p} />
          <button
            data-close
            onClick={close}
            aria-label="Close project details"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:border-white/60"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="px-6 pb-12 pt-6">
          <Image
            src={p.cover}
            alt={`${p.title} preview`}
            width={1280}
            height={800}
            unoptimized
            className="h-auto w-full border border-white/10"
          />
          <h2
            id="pp-title"
            className="mt-8 font-display text-4xl font-bold tracking-tight md:text-5xl"
          >
            {p.title}
          </h2>
          <p className="mt-4 text-[#b5b5b0]">{p.overview}</p>
          <p className={`${h} mt-8`}>My role</p>
          <p className="mt-2">{p.role}</p>
          <p className={`${h} mt-8`}>What it&apos;s made of</p>
          <ul className="mt-3 space-y-2 text-[#b5b5b0]">
            {p.features.map((f) => (
              <li key={f} className="border-l border-white/15 pl-4">
                {f}
              </li>
            ))}
          </ul>
          <p className={`${h} mt-8`}>Built with</p>
          <dl className="mt-3 space-y-4">
            {(Object.keys(p.stack) as (keyof Project["stack"])[])
              .filter((k) => p.stack[k].length)
              .map((k) => (
                <div key={k}>
                  <dt className="text-sm text-[#8a8a8a]">{k}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {p.stack[k].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 px-3 py-1 text-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center rounded-full px-6 text-sm ${l.label === "Live demo" ? "bg-white font-semibold text-black" : "border border-white/25 hover:border-white/60"}`}
              >
                {l.label === "Live demo" ? "Live demo ↗" : `${l.label} ↗`}
              </a>
            ))}
            {p.status === "concept" && (
              <>
                <button
                  disabled
                  aria-disabled
                  className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full border border-white/15 px-6 text-sm text-[#8a8a8a]"
                >
                  Not live
                </button>
                <p className="text-sm text-[#8a8a8a]">
                  No demo or repository exists for this concept yet.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
