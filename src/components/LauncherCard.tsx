"use client";

import { useRef } from "react";
import Link from "next/link";
import type { LauncherCard as CardData } from "@/data/cards";

// Chamfered HUD panel: the top-left and bottom-right corners are sliced off.
const CUT = 17;
const SHAPE = `polygon(${CUT}px 0, 100% 0, 100% calc(100% - ${CUT}px), calc(100% - ${CUT}px) 100%, 0 100%, 0 ${CUT}px)`;

/**
 * A launcher tile. No entrance animation — it renders in place. On hover the
 * card lifts in opacity and a spotlight tracks the pointer: brightest directly
 * under it, a mid shade just around it, fading to nothing at the edges.
 *
 * A clip-path removes the CSS border along with the corners, so the outline is
 * faked by layering: the outer element is the border colour and the inner one
 * is inset by a pixel and carries the fill.
 *
 * The pointer position is written to CSS custom properties on the element
 * itself, so moving the mouse never triggers a React re-render.
 */
export default function LauncherCard({
  card,
  onEnter,
  onLeave,
}: {
  card: CardData;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      href={card.href}
      data-cursor="grow"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onPointerMove={handleMove}
      style={{ clipPath: SHAPE }}
      // Height only grows at md+, where the cards sit on a single row. Below
      // that they stack into three rows and a taller card would overflow the
      // one-screen launcher on short viewports.
      className="group relative block h-full min-h-[98px] bg-line transition-colors duration-300 hover:bg-chalk/45 md:min-h-[182px]"
    >
      {/* Inner fill, inset by a pixel to leave the outer shape showing as a hairline. */}
      <span
        aria-hidden
        style={{ clipPath: SHAPE }}
        className="absolute inset-px bg-ink/45 backdrop-blur-md transition-colors duration-300 group-hover:bg-ink/80"
      />

      {/* Pointer spotlight: three stops give a bright core, a mid ring, then
          nothing — so pixels near the pointer sit at visibly different shades.
          Neutral white rather than an accent hue, so hover reads as light
          rather than colour. */}
      <span
        aria-hidden
        style={{
          clipPath: SHAPE,
          background:
            "radial-gradient(130px circle at var(--mx, 50%) var(--my, 50%), rgba(232,236,247,0.20), rgba(232,236,247,0.07) 38%, transparent 68%)",
        }}
        className="pointer-events-none absolute inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Diagonal highlight along the sliced bottom-right corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-px w-[23px] origin-bottom-right -rotate-45 bg-chalk/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col justify-between p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-widest text-mute">
            {card.index}
          </span>
          <span
            aria-hidden
            className="text-sm text-mute transition-colors duration-300 group-hover:text-chalk"
          >
            ↗
          </span>
        </div>

        <div className="mt-2.5 md:mt-4">
          <h2 className="text-xs font-semibold tracking-tight text-chalk sm:text-sm">
            {card.title}
          </h2>
          {/* `lowercase` overrides the section-wide uppercase. Hidden below md
              so the launcher always fits one screen. */}
          <p className="mt-1 hidden text-[11px] leading-snug text-mute lowercase text-pretty md:block">
            {card.desc}
          </p>
        </div>
      </div>
    </Link>
  );
}
