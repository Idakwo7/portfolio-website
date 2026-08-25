"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import { projectCategories, projects, type Project } from "@/data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Cards drift at slightly different rates so the grid never moves as a slab.
  const y = useTransform(scrollYProgress, [0, 1], [60, -60 - index * 12]);

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div style={{ y }}>
        <Link
          href={`/projects/${project.slug}`}
          className="group relative block overflow-hidden rounded-3xl border border-line bg-surface/40 p-8 transition-colors duration-500 hover:border-neon/40 sm:p-10"
        >
          {/* Accent wash that blooms on hover */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-60"
            style={{ background: project.accent }}
          />

          <div className="relative flex items-start justify-between gap-6">
            <div>
              <span className="font-mono text-xs tracking-widest text-mute uppercase">
                {project.category} · {project.year}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
            </div>
            <span
              aria-hidden
              className="mt-1 shrink-0 text-2xl text-mute transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-neon"
            >
              ↗
            </span>
          </div>

          <p className="relative mt-5 max-w-lg leading-relaxed text-mute text-pretty">
            {project.blurb}
          </p>

          <div className="relative mt-7 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line bg-ink/60 px-3 py-1 font-mono text-[11px] text-mute"
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
            style={{ background: `linear-gradient(to right, transparent, ${project.accent}, transparent)` }}
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const shown =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28 sm:py-36">
      <SectionHeading
        index="01"
        title="Selected work"
        caption="Things I've designed, built and shipped."
      />

      <div className="mb-12 flex flex-wrap gap-2">
        {projectCategories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === category
                ? "border-neon/60 bg-neon/10 text-neon"
                : "border-line text-mute hover:border-mute hover:text-chalk"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
