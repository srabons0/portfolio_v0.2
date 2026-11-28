"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { data } from "@/lib/data";

export default function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const t = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Dhaka",
          hour12: false,
        }),
      );
    t();
    const id = setInterval(t, 1000);
    return () => clearInterval(id);
  }, []);
  const top = () =>
    (window as any).__lenis
      ? (window as any).__lenis.scrollTo(0, { duration: 1.6 })
      : window.scrollTo({ top: 0, behavior: "smooth" });
  const col = "space-y-2 text-sm";
  const h = "mb-4 font-mono text-xs text-[#8a8a8a]";
  return (
    <footer className="overflow-hidden px-5 pt-24 md:px-10">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className={col}>
          <p className={h}>CONTACT</p>
          <a
            className="block hover:text-[#6aa9ff]"
            href={`mailto:${data.email}`}
          >
            {data.email}
          </a>
          <a
            className="block hover:text-[#6aa9ff]"
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
          >
            Resume
          </a>
        </div>
        <div className={col}>
          <p className={h}>ELSEWHERE</p>
          <a
            className="block hover:text-[#6aa9ff]"
            href={data.github}
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          <a
            className="block hover:text-[#6aa9ff]"
            href={data.linkedin}
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
        </div>
        <div className={col}>
          <p className={h}>LOCAL TIME</p>
          <p className="font-mono">
            {time || "--:--:--"}{" "}
            <span className="text-[#8a8a8a]">Dhaka, GMT+6</span>
          </p>
        </div>
        <div className="lg:text-right">
          <button
            onClick={top}
            aria-label="Back to top"
            className="grid h-16 w-16 place-items-center rounded-full border border-white/30 text-xl transition-colors hover:bg-white hover:text-black lg:ml-auto"
          >
            ↑
          </button>
        </div>
      </div>
      <div
        className="mt-20 flex items-center justify-between whitespace-nowrap font-display font-bold leading-[0.95] tracking-tighter"
        aria-hidden
      >
        <span className="text-[10.4vw]">SADMAN SAKID</span>
        <span className="relative ml-2 aspect-square w-[7vw] shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#161616]">
          <Image
            src="/images/portrait.webp"
            alt=""
            fill
            unoptimized
            sizes="10vw"
            className="object-cover object-top"
          />
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-2 py-8 font-mono text-xs text-[#8a8a8a]">
        <span>Built with Next.js, TypeScript and GSAP</span>
        <span className="flex gap-6">
          <button
            onClick={() => {
              sessionStorage.removeItem("seen");
              location.reload();
            }}
            className="hover:text-white"
          >
            Replay intro
          </button>
          <span>© 2026</span>
        </span>
      </div>
    </footer>
  );
}
