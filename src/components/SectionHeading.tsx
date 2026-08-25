import Reveal from "@/components/Reveal";
import ScrambleText from "@/components/ScrambleText";

export default function SectionHeading({
  index,
  title,
  caption,
}: {
  index: string;
  title: string;
  caption?: string;
}) {
  return (
    <div className="mb-14">
      <Reveal>
        <span className="font-mono text-xs tracking-[0.3em] text-neon uppercase">
          {index} — <ScrambleText text={title} />
        </span>
      </Reveal>
      {caption && (
        <Reveal delay={0.1}>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {caption}
          </h2>
        </Reveal>
      )}
    </div>
  );
}
