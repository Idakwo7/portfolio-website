"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { timeline } from "@/data/skills";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const lineScale = useTransform(scrollYProgress, [0.1, 0.8], [0, 1]);

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          title="About me"
          caption="I build the whole thing — and I care about both ends."
        />

        <div ref={ref} className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-mute text-pretty">
                I&apos;m a full stack developer who likes the parts most people
                split into two jobs. On a given day that means shaping a
                Postgres schema in the morning and obsessing over an easing
                curve in the afternoon — and I think the product is better when
                the same person does both.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-mute text-pretty">
                Most of my work lives in TypeScript: Next.js and React on the
                front, Node and Postgres behind it, with Go when a service needs
                to be lean. I care about type safety that reaches all the way to
                the database, interfaces that stay fast under real production
                data, and code the next person can actually read.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-mute text-pretty">
                When I&apos;m not shipping, I&apos;m usually writing about what
                broke and what I&apos;d do differently.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {[
                  { value: "5+", label: "Years building" },
                  { value: "30+", label: "Projects shipped" },
                  { value: "12+", label: "Happy clients" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-semibold text-gradient sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs tracking-wide text-mute uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Parallax timeline rail */}
          <motion.div style={{ y: portraitY }} className="relative">
            <div className="relative pl-8">
              <motion.div
                aria-hidden
                style={{ scaleY: lineScale }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-neon via-violet to-transparent"
              />
              {timeline.map((entry, i) => (
                <Reveal key={entry.year} delay={i * 0.08} className="relative mb-10 last:mb-0">
                  <span className="absolute top-1.5 -left-8 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-neon ring-4 ring-ink" />
                  <div className="font-mono text-xs tracking-widest text-neon">
                    {entry.year}
                  </div>
                  <h3 className="mt-2 text-lg font-medium">{entry.title}</h3>
                  <div className="text-sm text-mute/80">{entry.org}</div>
                  <p className="mt-2 text-sm leading-relaxed text-mute text-pretty">
                    {entry.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
