"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, reduced, EASE, D } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import IntroGate from "./IntroGate";

const go = () => {
  (window as any).__intro = true;
  window.dispatchEvent(new Event("intro"));
};

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);
  const locked = useRef(false);
  const release = () => {
    if (locked.current) {
      locked.current = false;
      unlockScroll();
    }
  };
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("seen") === "1";
    } catch {}
    if (seen) {
      setShow(false);
      go();
      return;
    }
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    lockScroll();
    locked.current = true;
    return () => {
      if (locked.current) {
        locked.current = false;
        unlockScroll();
      }
    };
  }, []);
  const reveal = () => {
    try {
      sessionStorage.setItem("seen", "1");
    } catch {}
    const tl = gsap.timeline({
      onComplete: () => {
        release();
        setShow(false);
      },
    });
    if (reduced()) {
      go();
      tl.to(root.current, { opacity: 0, duration: D.m, ease: EASE });
      return;
    }
    // content fades up, then the two panels part to reveal the hero
    tl.to(".g-content", { opacity: 0, y: -16, duration: D.m, ease: EASE })
      .add(go, "-=0.2")
      .to(".g-fx", { opacity: 0, duration: D.m, ease: EASE }, "<")
      .to(".g-l", { xPercent: -100, duration: D.l, ease: EASE }, "<")
      .to(".g-r", { xPercent: 100, duration: D.l, ease: EASE }, "<");
  };
  if (!show) return null;
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio intro"
    >
      <div className="g-l absolute inset-y-0 left-0 w-1/2 bg-[#0a0a0a]" />
      <div className="g-r absolute inset-y-0 right-0 w-1/2 bg-[#0a0a0a]" />
      <IntroGate onReveal={reveal} />
    </div>
  );
}
