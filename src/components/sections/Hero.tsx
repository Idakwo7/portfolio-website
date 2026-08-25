"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import Magnetic from "@/components/Magnetic";
import { site } from "@/data/site";

const NAME_WORDS = site.name.split(" ");

/**
 * Multi-layer parallax hero. Each layer maps the same 0→1 scroll progress to a
 * different travel distance, so the grid, glow, headline and scrim separate as
 * the visitor scrolls.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "62%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "120%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden"
    >
      {/* Layer 1 — blueprint grid, slowest */}
      <motion.div
        aria-hidden
        style={{ y: gridY, scale }}
        className="grid-bg absolute inset-0 -z-30 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
      />

      {/* Layer 2 — colour bloom */}
      <motion.div aria-hidden style={{ y: glowY }} className="absolute inset-0 -z-20">
        <div className="absolute top-1/4 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-violet/18 blur-[130px]" />
        <div className="absolute top-1/3 left-1/4 h-[30rem] w-[30rem] rounded-full bg-neon/14 blur-[120px]" />
        <div className="absolute right-1/5 bottom-1/4 h-[26rem] w-[26rem] rounded-full bg-pink/12 blur-[120px]" />
      </motion.div>

      {/* Layer 3 — drifting orbit rings, moving against the scroll */}
      <motion.div
        aria-hidden
        style={{ y: orbY }}
        className="absolute inset-0 -z-10 flex items-center justify-center"
      >
        {[520, 720, 940].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-line/70"
            style={{ width: size, height: size }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 90 + i * 40, repeat: Infinity, ease: "linear" }}
          >
            <span
              className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-neon"
              style={{ opacity: 0.9 - i * 0.25 }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Layer 4 — copy, fastest */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-xs tracking-widest text-mute uppercase backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          Available for work
        </motion.p>

        <h1 className="text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-7xl md:text-8xl">
          {NAME_WORDS.map((word, i) => (
            // The separating space sits outside the inline-block span — inside
            // it, the browser collapses it and the name copies run-together.
            <Fragment key={word}>
              <motion.span
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-gradient"
              >
                {word}
              </motion.span>
              {i < NAME_WORDS.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-mute text-pretty sm:text-lg"
        >
          {site.role} — {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic>
            <Link
              href="/#work"
              className="glow-ring inline-flex items-center gap-2 rounded-full bg-neon px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-chalk"
            >
              View my work
              <span aria-hidden>→</span>
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-line px-7 py-3.5 text-sm font-medium text-chalk transition-colors hover:border-neon/60 hover:text-neon"
            >
              Get in touch
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden
        style={{ opacity: copyOpacity }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-11 w-6 items-start justify-center rounded-full border border-line p-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-neon"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
