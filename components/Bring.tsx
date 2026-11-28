import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Bring() {
  return (
    <>
      <section id="bring" className="px-5 py-32 md:px-10 md:py-40">
        <Reveal>
          <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
            WHAT I BRING
          </p>
          <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
            What I bring
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {data.bring.map((b, i) => (
            <Reveal key={b.t} delay={(i % 2) * 80} className="h-full">
              <div className="h-full border border-white/10 bg-white/[0.03] p-8">
                <h3 className="font-display text-2xl font-bold">{b.t}</h3>
                <p className="mt-3 text-[#8a8a8a]">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="looking" className="px-5 pb-32 md:px-10">
        <Reveal>
          <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
            LOOKING FOR
          </p>
          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-6xl">
            What I&apos;m looking for
          </h2>
          <ul className="mt-10 border-t border-white/10">
            {data.looking.map((l) => (
              <li
                key={l}
                className="border-b border-white/10 py-5 text-xl md:text-2xl"
              >
                {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
