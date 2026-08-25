"use client";

import { useEffect, useState } from "react";
import { CIPHER_GLYPHS as GLYPHS } from "@/data/glyphs";

/**
 * Decrypts each string in `texts` one after another: the cipher churns, resolves
 * left-to-right into the word, holds, then scrambles on into the next one. The
 * final string stays on screen.
 *
 * Reduced-motion visitors get the final string immediately.
 */
export default function ScrambleHeading({
  texts,
  className,
  charMs = 55,
  startDelay = 250,
  holdMs = 1100,
}: {
  texts: string[];
  className?: string;
  /** How long each character waits before settling. */
  charMs?: number;
  /** Pause before the first character of a phase settles. */
  startDelay?: number;
  /** How long a fully-resolved phase stays before the next begins. */
  holdMs?: number;
}) {
  const final = texts[texts.length - 1] ?? "";
  const [display, setDisplay] = useState(final);

  // No "already ran" ref guard here: under StrictMode the effect is mounted,
  // cleaned up and mounted again, and such a guard would cancel the first run
  // and then skip the second, leaving the text permanently unscrambled.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(final);
      return;
    }

    // Duration of one phase: lead-in, every character settling, then the hold.
    const phaseMs = texts.map((t) => startDelay + t.length * charMs + holdMs);

    let raf = 0;
    // Anchor to the first frame's own timestamp rather than performance.now(),
    // so the two clocks can never disagree.
    let begin: number | null = null;

    const tick = (now: number) => {
      if (begin === null) begin = now;
      let elapsed = now - begin;

      // Find the phase this timestamp falls in.
      let phase = 0;
      while (phase < phaseMs.length - 1 && elapsed >= phaseMs[phase]) {
        elapsed -= phaseMs[phase];
        phase++;
      }

      const target = texts[phase];
      let out = "";
      let settled = true;

      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        // Spaces hold their place so the word shape stays readable.
        if (ch === " ") {
          out += ch;
          continue;
        }
        if (elapsed >= startDelay + i * charMs) {
          out += ch;
        } else {
          out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          settled = false;
        }
      }

      setDisplay(out);

      // Keep animating until the last phase has fully settled.
      const isLastPhase = phase === texts.length - 1;
      if (!isLastPhase || !settled) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [texts, charMs, startDelay, holdMs, final]);

  return (
    <span className={className}>
      {/* The real text stays in the a11y tree while glyphs churn visually. */}
      <span aria-hidden>{display}</span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
