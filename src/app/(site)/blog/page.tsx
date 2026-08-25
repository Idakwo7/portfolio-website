import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building full stack web products.",
};

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <div className="relative">
      <div aria-hidden className="grid-bg absolute inset-x-0 top-0 h-96 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-3xl px-6 pt-36 pb-24">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] text-neon uppercase">
            Writing
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Notes from the build
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg text-mute text-pretty">
            Things I&apos;ve learned shipping full stack products — mostly the
            parts that went wrong first.
          </p>
        </Reveal>

        <ul className="mt-16 border-t border-line">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block border-b border-line py-8 transition-colors hover:border-neon/40"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-mute">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{post.readingTime} min read</span>
                </div>
                <h2 className="mt-3 text-2xl font-medium transition-colors group-hover:text-neon">
                  {post.title}
                </h2>
                <p className="mt-2 leading-relaxed text-mute text-pretty">
                  {post.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-mute">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
