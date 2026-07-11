import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BlurFade } from "@/components/blur-fade";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building products, design, and engineering.",
};

const STEP = 0.05;

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className="flex flex-col gap-10">
      <BlurFade delay={STEP}>
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      </BlurFade>
      <div className="flex flex-col">
        {posts.map((post, index) => (
          <BlurFade key={post.slug} delay={STEP * 2 + index * STEP}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-4 border-b border-border py-5 first:pt-0 last:border-none"
            >
              {post.image && (
                <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-24">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium transition-colors group-hover:text-muted-foreground">
                    {post.title}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    {formatDate(post.publishedAt)}
                  </span>
                </div>
                {post.summary && (
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.summary}
                  </p>
                )}
              </div>
            </Link>
          </BlurFade>
        ))}
        {posts.length === 0 && (
          <p className="text-muted-foreground">No posts yet.</p>
        )}
      </div>
    </main>
  );
}
