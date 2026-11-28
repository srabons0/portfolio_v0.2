"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, reduced } from "@/lib/gsap";
import { data } from "@/lib/data";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(".c-line", {
        yPercent: 110,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".c-head", start: "top 80%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      f = new FormData(form);
    const name = String(f.get("name") || "").trim(),
      email = String(f.get("email") || "").trim(),
      message = String(f.get("message") || "").trim();
    const er: Record<string, string> = {};
    if (name.length < 2) er.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email))
      er.email = "Enter a valid email address.";
    if (message.length < 10) er.message = "Write at least 10 characters.";
    setErr(er);
    if (Object.keys(er).length) return;
    // TODO: swap for a real endpoint (Formspree, Resend, API route). For now it opens the visitor's mail app.
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(`${message}\n\n${name} (${email})`)}`;
    form.reset();
    setToast(true);
    setTimeout(() => setToast(false), 3500);
  }
  const field =
    "w-full border-b border-white/20 bg-transparent py-4 text-lg outline-none placeholder:text-[#8a8a8a] focus:border-[#6aa9ff]";
  return (
    <section ref={root} id="contact" className="px-5 py-32 md:px-10 md:py-48">
      <p className="font-mono text-xs tracking-[.2em] text-[#8a8a8a]">
        CONTACT
      </p>
      <h2 className="c-head mt-8 font-display text-[13vw] font-bold leading-[1] tracking-tighter md:text-[9vw]">
        {["Let's build", "something together."].map((l) => (
          <span key={l} className="block overflow-hidden pb-[0.14em]">
            <span className="c-line block">{l}</span>
          </span>
        ))}
      </h2>
      <div className="mt-16 grid gap-16 md:grid-cols-[auto_1fr]">
        <a
          href={`mailto:${data.email}`}
          aria-label="Email me"
          className="grid h-32 w-32 place-items-center rounded-full border border-white/30 text-4xl transition-colors hover:bg-white hover:text-black"
        >
          ↗
        </a>
        <form onSubmit={submit} noValidate className="max-w-2xl space-y-6">
          {(["name", "email", "message"] as const).map((k) => (
            <div key={k}>
              <label htmlFor={k} className="sr-only">
                {k}
              </label>
              {k === "message" ? (
                <textarea
                  id={k}
                  name={k}
                  rows={4}
                  placeholder="Message"
                  className={field}
                  aria-invalid={!!err[k]}
                />
              ) : (
                <input
                  id={k}
                  name={k}
                  type={k === "email" ? "email" : "text"}
                  placeholder={k === "name" ? "Name" : "Email"}
                  className={field}
                  aria-invalid={!!err[k]}
                />
              )}
              {err[k] && (
                <p className="mt-2 text-sm text-red-400" role="alert">
                  {err[k]}
                </p>
              )}
            </div>
          ))}
          <button
            type="submit"
            className="rounded-full bg-white px-8 py-4 font-semibold text-black"
          >
            Send message
          </button>
        </form>
      </div>
      {toast && (
        <div
          role="status"
          className="fixed bottom-8 left-1/2 z-[96] -translate-x-1/2 rounded-full bg-white px-6 py-3 text-sm text-black"
        >
          Opening your mail app to send the message.
        </div>
      )}
    </section>
  );
}
