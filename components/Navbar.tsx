"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

const links: [string, string][] = [
  ["Projects", "#projects"],
  ["How I work", "#process"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Connect", "#connect"],
];
const ext = (h: string) =>
  h.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const tg = toggle.current;
    lockScroll();
    const items = () => [
      ...panel.current!.querySelectorAll<HTMLElement>("a[href],button"),
    ];
    items()[0]?.focus();
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const els = items(),
        first = els[0],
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
    addEventListener("hashchange", close);
    addEventListener("popstate", close);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("hashchange", close);
      removeEventListener("popstate", close);
      unlockScroll();
      tg?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <>
      <header className="h-in fixed inset-x-0 top-0  z-[80] flex items-center justify-between px-5 py-4 text-white mix-blend-difference md:px-10 ">
        <a href="#home" className="font-display text-lg font-bold">
          code by Sadman
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-sm xl:flex">
          <div
            className="transition-opacity duration-[400ms] hover:opacity-60 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Home
          </div>
          {links.map(([l, h]) => (
            <a
              key={l}
              href={h}
              {...ext(h)}
              className="transition-opacity duration-[400ms] hover:opacity-60"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`#connect`}
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black sm:block"
          >
            Hire me
          </a>
          <button
            ref={toggle}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/60 xl:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
      {open &&
        createPortal(
          <div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-[#0a0a0a] px-5 py-4 text-white"
            data-lenis-prevent
          >
            <div className="flex h-12 items-center justify-between">
              <span className="font-display text-lg font-bold">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30"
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
            <nav aria-label="Mobile" className="mt-4 flex flex-col">
              {links.map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setOpen(false)}
                  {...ext(h)}
                  className="border-b border-white/10 py-4 text-2xl"
                >
                  {l}
                </a>
              ))}
              <a
                href={`#connect`}
                onClick={() => setOpen(false)}
                className="mt-8 rounded-full bg-white px-6 py-3 text-center font-semibold text-black"
              >
                Hire me
              </a>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
