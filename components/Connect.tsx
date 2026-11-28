"use client";
import { useRef, useState } from "react";
import { connectCards, socials } from "@/lib/data";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function Connect() {
  const [copied, setCopied] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
    } catch {
      const a = document.createElement("textarea");
      a.value = socials.email;
      document.body.appendChild(a);
      a.select();
      document.execCommand("copy");
      a.remove();
    }
    setCopied(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="connect" className="px-5 py-32 md:px-10 md:py-40">
      <Reveal>
        <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
          CONNECT
        </p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Get in touch
        </h2>
        <p className="mt-4 max-w-xl text-[#8a8a8a]">
          Pick whichever channel suits you. Email and LinkedIn are the best
          places for job enquiries.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {connectCards.map((c, i) => (
          <Reveal key={c.key} delay={i * 60} className="h-full">
            <div className="flex h-full flex-col border border-white/10 bg-white/[0.03] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15">
                <Icon k={c.key} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{c.name}</h3>
              <p className="mt-2 text-sm text-[#8a8a8a]">{c.best}</p>
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                <p className="min-w-0 break-words font-mono text-xs">
                  {c.value}
                </p>
                {c.key === "email" && (
                  <button
                    onClick={copy}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[11px] hover:border-white/60"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                )}
              </div>
              <p className="mt-2 font-mono text-[11px] text-[#8a8a8a]">
                {c.response}
              </p>
              {c.key === "email" && (
                <p className="sr-only" role="status">
                  {copied ? "Email address copied" : ""}
                </p>
              )}
              <div className="mt-auto pt-6">
                {c.key !== "email" && (
                  <a
                    href={c.href}
                    {...(c.key === "email" ? {} : { target: "_blank" })}
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black"
                  >
                    Connect <span aria-hidden>→</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
