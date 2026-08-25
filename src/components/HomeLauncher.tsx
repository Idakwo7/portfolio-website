"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import EncryptionField from "@/components/EncryptionField";
import ScrambleHeading from "@/components/ScrambleHeading";
import LauncherCard from "@/components/LauncherCard";
import { launcherCards } from "@/data/cards";
import { randomPhrase } from "@/data/phrases";

const ease = [0.16, 1, 0.3, 1] as const;

// The headline decrypts through these in order and rests on the last one.
// Module-level so the array identity stays stable across renders.
const HEADLINES = ["Welcome", "Let us connect"];

/**
 * Deterministic pseudo-random in [0,1) from a card index and a salt. Seeded
 * rather than Math.random() so the server and client render identical values —
 * real randomness here would trip a hydration mismatch.
 */
function seeded(index: number, salt: number) {
  const n = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/** Per-card drift: each tile bobs on its own amplitude, period and phase. */
function floatFor(index: number) {
  return {
    y: 16 + seeded(index, 1) * 22, // 16–38px vertical travel
    x: 2 + seeded(index, 2) * 5, // 2–7px lateral sway
    duration: 4 + seeded(index, 3) * 3.5, // 4–7.5s per cycle
    delay: seeded(index, 4) * 2.5, // staggered starts
  };
}

export default function HomeLauncher() {
  // Hovering a launcher card freezes the churning cipher into a static field
  // and decrypts a hidden phrase in the middle of it.
  const [frozen, setFrozen] = useState(false);
  const [phrase, setPhrase] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  // The drift only runs on wide screens. Below md the cards stack into rows
  // where floating reads as jitter rather than as depth, and it costs battery
  // on phones for no visual gain. Starts false so SSR and hydration agree.
  const [canFloat, setCanFloat] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setCanFloat(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Draw the decrypted phrase directly beneath the headline. Measuring beats a
  // fixed ratio here — the heading's position moves with viewport height.
  const navRef = useRef<HTMLElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [phraseY, setPhraseY] = useState<number | null>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const section = sectionRef.current;
    if (!heading || !section) return;

    // Measure against the section, which is the canvas's coordinate space —
    // the heading's own offsetTop is relative to its centring wrapper.
    const measure = () => {
      const top = heading.getBoundingClientRect().bottom - section.getBoundingClientRect().top;
      setPhraseY(Math.round(top + 26));
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    observer.observe(section);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const onCardEnter = () => {
    setFrozen(true);
    setPhrase(randomPhrase());
  };
  const onCardLeave = () => {
    setFrozen(false);
    setPhrase(null);
  };

  return (
    // `uppercase` here cascades to every label on the launcher — headline,
    // card titles and descriptions — so the whole screen reads as caps.
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[540px] flex-col overflow-hidden bg-ink uppercase"
    >
      {/* The cipher field fills the whole screen, sitting behind everything. It
          uses a positive z-index (not negative) so it stays above the page's
          own ink background instead of being painted behind it. */}
      <div className="absolute inset-0 z-0">
        <EncryptionField frozen={frozen} phrase={phrase} phraseY={phraseY} />
      </div>

      {/* Legibility washes — light enough that the field still reads clearly,
          just dimmed where text sits. */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0.35)_0%,rgba(5,6,10,0.15)_45%,rgba(5,6,10,0.55)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-gradient-to-b from-ink/70 via-transparent to-ink/90"
      />

      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-10">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="font-mono text-sm tracking-widest text-chalk drop-shadow-[0_0_8px_rgba(5,6,10,0.9)]"
        >
          <span className="text-neon">/</span>idakwo
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-[11px] tracking-widest text-mute uppercase backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          Available
        </motion.span>
      </div>

      {/* Centre headline */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center">
        {/* Dark halo behind the words so they never clash with the cipher. */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-[52rem] max-w-[94vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-ink/75 blur-3xl"
        />
        <motion.h1
          ref={headingRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease }}
          className="relative text-4xl font-semibold tracking-tight text-balance text-chalk drop-shadow-[0_2px_24px_rgba(5,6,10,0.95)] sm:text-6xl md:text-7xl"
        >
          <ScrambleHeading texts={HEADLINES} charMs={90} holdMs={1500} />
        </motion.h1>
      </div>

      {/* Card launcher row */}
      <nav ref={navRef} className="relative z-20 px-6 pb-8 sm:px-10 sm:pb-10">
        <ul className="mx-auto grid max-w-[930px] grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-6 md:grid-cols-5 md:gap-7">
          {launcherCards.map((card, i) => {
            const drift = floatFor(i);
            const floating = canFloat && !reduceMotion;
            return (
              <li
                key={card.href}
                // Each card drifts on its own loop, so the row never pulses in
                // unison. Off below md and for reduced-motion visitors, and
                // paused for every card while any one of them is hovered.
                className={[
                  floating ? "card-float" : "",
                  // The odd 5th card spans the row on the 2-col mobile grid.
                  i === launcherCards.length - 1 ? "col-span-2 md:col-span-1" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={
                  floating
                    ? ({
                        "--fx": `${drift.x}px`,
                        "--fy": `${drift.y}px`,
                        animationDuration: `${drift.duration}s`,
                        animationDelay: `${drift.delay}s`,
                        animationPlayState: frozen ? "paused" : "running",
                      } as React.CSSProperties)
                    : undefined
                }
              >
                <LauncherCard card={card} onEnter={onCardEnter} onLeave={onCardLeave} />
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
