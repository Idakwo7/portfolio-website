"use client";

import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          title="The stack"
          caption="Tools I reach for, and how deep I go."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.1}>
              <div className="h-full rounded-3xl border border-line bg-surface/40 p-8 transition-colors duration-500 hover:border-neon/30">
                <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-2 text-sm text-mute text-pretty">{group.caption}</p>

                <ul className="mt-8 space-y-5">
                  {group.skills.map((skill, si) => (
                    <li key={skill.name}>
                      <div className="mb-2 flex items-baseline justify-between">
                        <span className="text-sm text-chalk">{skill.name}</span>
                        <span className="font-mono text-xs text-mute">{skill.level}%</span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-line">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-neon to-violet"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{
                            duration: 1.1,
                            delay: 0.15 + si * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
