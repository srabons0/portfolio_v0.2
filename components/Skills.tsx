import { data } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-32 md:px-10 md:py-40">
      <Reveal>
        <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
          ( STACK ) <span className="blink">_</span>
        </p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl">
          What I build with
        </h2>
      </Reveal>
      <div className="mt-16 space-y-12">
        {Object.entries(data.skills).map(([cat, items]) => (
          <Reveal key={cat}>
            <div className="grid gap-4 border-t border-white/10 pt-6 md:grid-cols-[220px_1fr]">
              <h3 className="font-mono text-sm text-[#8a8a8a]">{cat}</h3>
              <ul className="flex flex-wrap gap-3">
                {items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/10 px-4 py-3 text-sm transition-colors duration-[400ms] hover:border-[#6aa9ff] hover:text-[#6aa9ff]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
