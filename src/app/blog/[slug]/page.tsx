import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { BlurFade } from "@/components/blur-fade";
import { formatDate, getPost, getPosts } from "@/lib/blog";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: post.image ? { images: [post.image] } : undefined,
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="flex flex-col gap-10">
      <BlurFade delay={0.05}>
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden
            className="size-3.5 transition-transform duration-200 ease-[var(--ease-out-strong)] group-hover:-translate-x-0.5"
          />
          Blog
        </Link>
      </BlurFade>
      <BlurFade delay={0.1}>
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {post.title}
          </h1>
          <time
            dateTime={post.publishedAt}
            className="text-sm text-muted-foreground"
          >
            {formatDate(post.publishedAt)}
          </time>
        </header>
      </BlurFade>
      {post.image && (
        <BlurFade delay={0.15}>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(min-width: 640px) 42em, 100vw"
              priority
              className="object-cover"
            />
          </div>
        </BlurFade>
      )}
      <BlurFade delay={0.2}>
        <article className="typeset typeset-notes max-w-[42em]">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </article>
      </BlurFade>
    </main>
  );
}
