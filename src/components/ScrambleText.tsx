"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/\\[]{}#$%&*";

/**
 * Decodes text one character at a time, filling the not-yet-settled positions
 * with random glyphs. Runs once when scrolled into view.
 */
export default function ScrambleText({
  text,
  className,
  speed = 2,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let raf = 0;

    const run = () => {
      const settled = Math.floor(frame / speed);

      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (i < settled || char === " ") return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );

      if (settled >= text.length) {
        setDisplay(text);
        return;
      }

      frame += 1;
      raf = requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || done.current) return;
        done.current = true;
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.5 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, speed]);

  return (
    <span ref={ref} className={className}>
      {/* The real text stays in the a11y tree while glyphs churn visually. */}
      <span aria-hidden>{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
