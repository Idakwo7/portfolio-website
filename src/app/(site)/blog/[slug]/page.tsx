import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Reveal from "@/components/Reveal";
import { getPost, getPosts } from "@/lib/posts";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return {};

  return { title: post.title, description: post.summary };
}

const components = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight text-chalk" {...props} />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="mt-10 mb-3 text-xl font-medium text-chalk" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mt-5 leading-[1.85] text-mute text-pretty" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-5 space-y-2 pl-5 text-mute marker:text-neon" {...props} />
  ),
  li: (props: React.ComponentProps<"li">) => (
    <li className="list-disc leading-relaxed" {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a className="text-neon underline underline-offset-4 hover:text-chalk" {...props} />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-medium text-chalk" {...props} />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-neon" {...props} />
  ),
  pre: (props: React.ComponentProps<"pre">) => (
    <pre className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface/60 p-5 font-mono text-sm" {...props} />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote className="mt-6 border-l-2 border-neon/50 pl-5 text-mute italic" {...props} />
  ),
};

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="relative">
      <div aria-hidden className="grid-bg absolute inset-x-0 top-0 h-96 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-2xl px-6 pt-36 pb-24">
        <Reveal>
          <Link href="/blog" className="font-mono text-xs text-mute transition-colors hover:text-neon">
            ← All posts
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 flex items-center gap-3 font-mono text-xs text-mute">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden>·</span>
            <span>{post.readingTime} min read</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>
        </Reveal>

        <div className="mt-10 border-t border-line pt-2">
          <MDXRemote source={post.content} components={components} />
        </div>

        <div className="mt-16 flex flex-wrap gap-2 border-t border-line pt-8">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-mute">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
