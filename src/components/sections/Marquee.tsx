"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const WORDS = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Go",
  "Docker",
  "Redis",
  "GraphQL",
  "Tailwind",
];

/**
 * Two counter-scrolling bands whose speed is driven by scroll position, so the
 * strip reads as another parallax layer rather than a looping banner.
 */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const left = useTransform(scrollYProgress, [0, 1], ["2%", "-22%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-22%", "2%"]);

  return (
    <div
      ref={ref}
      className="relative border-y border-line/60 py-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <motion.div style={{ x: left }} className="flex gap-10 whitespace-nowrap">
        {[...WORDS, ...WORDS].map((word, i) => (
          <span
            key={`a-${i}`}
            className="text-4xl font-semibold tracking-tight text-mute/30 sm:text-6xl"
          >
            {word}
            <span className="ml-10 text-neon/50">✦</span>
          </span>
        ))}
      </motion.div>
      <motion.div style={{ x: right }} className="mt-5 flex gap-10 whitespace-nowrap">
        {[...WORDS.slice().reverse(), ...WORDS.slice().reverse()].map((word, i) => (
          <span
            key={`b-${i}`}
            className="text-4xl font-semibold tracking-tight text-mute/15 sm:text-6xl"
          >
            {word}
            <span className="ml-10 text-violet/40">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
