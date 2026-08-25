"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm text-chalk placeholder:text-mute/60 outline-none transition-colors focus:border-neon/60";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-violet/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          title="Contact"
          caption="Got something you want built? Let's talk."
        />

        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-mute text-pretty">
                I&apos;m currently open to full-time roles, contract work and
                interesting freelance builds. Tell me what you&apos;re working
                on and I&apos;ll get back to you within a day or two.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={`mailto:${site.email}`}
                className="mt-8 inline-block text-xl font-medium break-all text-chalk underline decoration-neon/40 underline-offset-8 transition-colors hover:text-neon sm:text-2xl"
              >
                {site.email}
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex gap-3">
                {Object.entries(site.socials).map(([name, href]) => (
                  <Magnetic key={name} strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex rounded-full border border-line px-5 py-2.5 text-sm text-mute capitalize transition-colors hover:border-neon/60 hover:text-neon"
                    >
                      {name}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-line bg-surface/40 p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs tracking-wide text-mute uppercase">
                    Name
                  </label>
                  <input id="name" name="name" required maxLength={100} className={field} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs tracking-wide text-mute uppercase">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required maxLength={200} className={field} placeholder="you@company.com" />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block text-xs tracking-wide text-mute uppercase">
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} maxLength={2000} className={`${field} resize-none`} placeholder="What are you building?" />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileTap={{ scale: 0.98 }}
                className="glow-ring mt-6 w-full rounded-xl bg-neon py-3.5 text-sm font-medium text-ink transition-colors hover:bg-chalk disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : "Send message"}
              </motion.button>

              <p aria-live="polite" className="mt-3 min-h-5 text-center text-sm">
                {status === "sent" && <span className="text-neon">Thanks — I&apos;ll be in touch soon.</span>}
                {status === "error" && <span className="text-pink">{error}</span>}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
