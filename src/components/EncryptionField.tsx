"use client";

import { useEffect, useRef } from "react";
import { CIPHER_GLYPHS as CHARS } from "@/data/glyphs";

/**
 * A full-screen grid of random glyphs — Latin, digits, katakana, Greek and
 * Cyrillic — that constantly re-scrambles in place, like an encryption cipher
 * churning. Nothing falls; each tick a random subset of cells changes
 * character and brightness.
 *
 * - `frozen` stops the churn and holds the last field (used while a card is
 *   hovered).
 * - `phrase` (when non-null) makes the cipher "decrypt" a hidden message into
 *   the middle of the field, character by character. Passing null clears it.
 *
 * Honours prefers-reduced-motion by painting one static field and never
 * animating.
 */
export default function EncryptionField({
  frozen = false,
  phrase = null,
  phraseY = null,
}: {
  frozen?: boolean;
  phrase?: string | null;
  /** Baseline (px from the top) to draw the phrase on. Falls back to a ratio. */
  phraseY?: number | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frozenRef = useRef(frozen);
  const phraseRef = useRef<string | null>(phrase);
  const phraseYRef = useRef<number | null>(phraseY);
  const phraseSeq = useRef(0);

  useEffect(() => {
    frozenRef.current = frozen;
  }, [frozen]);

  useEffect(() => {
    phraseYRef.current = phraseY;
  }, [phraseY]);

  useEffect(() => {
    phraseRef.current = phrase;
    phraseSeq.current += 1; // signal the draw loop that the message changed
  }, [phrase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Glyph size, and the grid spacing derived from it.
    const FONT_SIZE = 14;
    const CELL = FONT_SIZE + 6;
    const INK = "#05060a";
    const NEON = "76,240,255";
    const VIOLET = "155,107,255";
    const PINK = "255,95,162";

    let cols = 0;
    let rows = 0;
    let glyphs: Uint8Array = new Uint8Array(0); // index into CHARS
    let alphas: Float32Array = new Float32Array(0);
    let hues: Uint8Array = new Uint8Array(0); // 0 neon, 1 violet, 2 pink
    let width = 0;
    let height = 0;
    let dpr = 1;

    const rgb = (h: number) => (h === 1 ? VIOLET : h === 2 ? PINK : NEON);
    const randGlyph = () => (Math.random() * CHARS.length) | 0;

    // Mostly dim, a few mid, rare bright — gives the field depth.
    const rollAlpha = () => {
      const r = Math.random();
      if (r < 0.008) return 0.7;
      if (r < 0.05) return 0.32;
      if (r < 0.2) return 0.15;
      return 0.05 + Math.random() * 0.05;
    };
    const rollHue = () => {
      const r = Math.random();
      return r < 0.02 ? 1 : r < 0.035 ? 2 : 0;
    };

    const drawCell = (i: number) => {
      const x = (i % cols) * CELL;
      const y = Math.floor(i / cols) * CELL;
      ctx.fillStyle = INK;
      ctx.fillRect(x, y, CELL, CELL);
      ctx.fillStyle = `rgba(${rgb(hues[i])},${alphas[i]})`;
      ctx.fillText(CHARS[glyphs[i]], x + 2, y + 2);
    };

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);

      const count = cols * rows;
      glyphs = new Uint8Array(count);
      alphas = new Float32Array(count);
      hues = new Uint8Array(count);
      for (let i = 0; i < count; i++) {
        glyphs[i] = randGlyph();
        alphas[i] = rollAlpha();
        hues[i] = rollHue();
      }

      ctx.textBaseline = "top";
      ctx.font = `${FONT_SIZE}px var(--font-mono), monospace`;
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, width, height);
      for (let i = 0; i < count; i++) drawCell(i);
    };

    // --- decrypting phrase state ---
    // The phrase is drawn at its own larger size with its own tight letter
    // spacing, independent of the background cells. It sits low on the screen —
    // clear of the headline's dark halo, which would otherwise hide it — in the
    // gap above the launcher cards.
    const PHRASE_FONT = 20;
    const PHRASE_BAND = PHRASE_FONT + 10;
    const PHRASE_Y_RATIO = 0.72;

    type Phrase = { text: string; y: number; startX: number; advance: number; startT: number };
    let active: Phrase | null = null;
    let lastSeq = phraseSeq.current;

    const placePhrase = (raw: string, t: number): Phrase => {
      // Canvas text isn't reachable by CSS, so uppercase it here to match the
      // rest of the launcher.
      const text = `> ${raw.toUpperCase()}`;
      const advance = Math.round(PHRASE_FONT * 0.66);
      const startX = Math.round((width - text.length * advance) / 2);
      // Prefer the measured gap above the cards; fall back to a ratio.
      const measured = phraseYRef.current;
      const y = Math.round(
        measured != null && measured > PHRASE_BAND && measured < height
          ? measured
          : height * PHRASE_Y_RATIO,
      );
      return { text, y, startX, advance, startT: t };
    };

    // Repaint every grid cell the phrase band overlapped, so the field closes
    // back over it seamlessly.
    const clearPhrase = (p: Phrase) => {
      const firstRow = Math.max(0, Math.floor(p.y / CELL) - 1);
      const lastRow = Math.min(rows - 1, Math.ceil((p.y + PHRASE_BAND) / CELL));
      for (let row = firstRow; row <= lastRow; row++) {
        const base = row * cols;
        for (let col = 0; col < cols; col++) drawCell(base + col);
      }
    };

    const drawPhrase = (p: Phrase, t: number) => {
      const elapsed = t - p.startT;

      // Clear a clean ink band so the message reads on its own.
      ctx.fillStyle = INK;
      ctx.fillRect(0, p.y - 5, width, PHRASE_BAND);

      ctx.font = `${PHRASE_FONT}px var(--font-mono), monospace`;
      for (let idx = 0; idx < p.text.length; idx++) {
        const ch = p.text[idx];
        if (ch === " ") continue;
        const x = p.startX + idx * p.advance;
        if (x < -p.advance || x > width) continue;

        // Each character settles left-to-right; before it settles it flickers.
        const settleAt = 140 + idx * 42;
        if (elapsed >= settleAt) {
          ctx.fillStyle = `rgba(${NEON},0.95)`;
          ctx.fillText(ch, x, p.y);
        } else {
          ctx.fillStyle = `rgba(${NEON},0.55)`;
          ctx.fillText(CHARS[randGlyph()], x, p.y);
        }
      }
      // Restore the field's own font for the background cells.
      ctx.font = `${FONT_SIZE}px var(--font-mono), monospace`;
    };

    let raf = 0;
    let last = 0;
    const TICK_MS = 55;

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);

      // React the message changing.
      if (phraseSeq.current !== lastSeq) {
        lastSeq = phraseSeq.current;
        if (active) {
          clearPhrase(active);
          active = null;
        }
        if (phraseRef.current) active = placePhrase(phraseRef.current, t);
      }

      // Global churn (skipped while frozen).
      if (!frozenRef.current) {
        if (t - last >= TICK_MS) {
          last = t;
          const count = cols * rows;
          const changes = Math.floor(count * 0.06);
          for (let n = 0; n < changes; n++) {
            const i = (Math.random() * count) | 0;
            glyphs[i] = randGlyph();
            if (Math.random() < 0.5) alphas[i] = rollAlpha();
            if (Math.random() < 0.1) hues[i] = rollHue();
            drawCell(i);
          }
        }
      }

      // The decrypting phrase redraws every frame while it's active, even
      // though the rest of the field is frozen. Once each character passes its
      // settle time it simply renders its final glyph, so the line holds.
      if (active) drawPhrase(active, t);
    };

    setup();
    if (!reduced) raf = requestAnimationFrame(loop);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        active = null;
        setup();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full"
    />
  );
}
