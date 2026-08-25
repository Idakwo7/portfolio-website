import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { getPosts } from "@/lib/posts";

export default async function LatestPosts() {
  const posts = (await getPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          title="Writing"
          caption="Notes from things I've built and broken."
        />

        <ul className="border-t border-line">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2 border-b border-line py-8 transition-colors hover:border-neon/40 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
              >
                <div>
                  <h3 className="text-xl font-medium transition-colors group-hover:text-neon sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute text-pretty">
                    {post.summary}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-mute">
                  {post.readingTime} min read
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <Link
            href="/blog"
            className="mt-10 inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-neon"
          >
            Read all posts <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
