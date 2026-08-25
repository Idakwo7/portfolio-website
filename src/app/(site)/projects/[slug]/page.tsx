import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};

  return { title: project.title, description: project.blurb };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article className="relative">
      {/* Hero band tinted with the project's accent */}
      <div className="relative overflow-hidden border-b border-line pt-36 pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: project.accent }}
        />
        <div aria-hidden className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <Link href="/#work" className="font-mono text-xs text-mute transition-colors hover:text-neon">
              ← Back to work
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mute text-pretty">
              {project.blurb}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {[
                { k: "Year", v: project.year },
                { k: "Role", v: project.role },
                { k: "Category", v: project.category },
                { k: "Stack", v: `${project.stack.length} tools` },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="text-xs tracking-widest text-mute uppercase">{item.k}</dt>
                  <dd className="mt-1.5 text-sm text-chalk">{item.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="text-xs tracking-[0.3em] text-neon uppercase">Overview</h2>
          <p className="mt-5 text-lg leading-relaxed text-mute text-pretty">
            {project.overview}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-3 gap-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-line bg-surface/40 p-5 text-center">
                <div className="text-2xl font-semibold text-gradient sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-mute">{metric.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-16 text-xs tracking-[0.3em] text-neon uppercase">
            What I built
          </h2>
          <ul className="mt-6 space-y-4">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-4 text-mute">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                <span className="leading-relaxed text-pretty">{highlight}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h2 className="mt-16 text-xs tracking-[0.3em] text-neon uppercase">Stack</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded-full border border-line bg-surface/40 px-4 py-1.5 font-mono text-xs text-mute">
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {(project.live || project.repo) && (
          <Reveal delay={0.25}>
            <div className="mt-14 flex flex-wrap gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glow-ring rounded-full bg-neon px-7 py-3 text-sm font-medium text-ink transition-colors hover:bg-chalk"
                >
                  Visit live site ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-line px-7 py-3 text-sm transition-colors hover:border-neon/60 hover:text-neon"
                >
                  View source ↗
                </a>
              )}
            </div>
          </Reveal>
        )}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-xs tracking-[0.3em] text-mute uppercase">Next up</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group rounded-2xl border border-line p-6 transition-colors hover:border-neon/40"
              >
                <div className="font-mono text-xs text-mute">{other.category}</div>
                <div className="mt-2 text-lg font-medium transition-colors group-hover:text-neon">
                  {other.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
