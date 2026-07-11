import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import { BlurFade } from "@/components/blur-fade";
import { CompanyLogo } from "@/components/company-logo";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/portfolio";
import { formatDate, getPosts } from "@/lib/blog";

const STEP = 0.05;

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <main className="flex flex-col gap-16">
      <section id="hero" className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-3">
          <BlurFade delay={STEP}>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {DATA.name}
            </h1>
          </BlurFade>
          <BlurFade delay={STEP * 2}>
            <p className="max-w-[42ch] text-pretty text-muted-foreground sm:text-lg">
              {DATA.description}
            </p>
          </BlurFade>
        </div>
        <BlurFade delay={STEP}>
          <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted sm:size-24">
            {DATA.avatarUrl ? (
              <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                fill
                sizes="96px"
                priority
                className="object-cover"
              />
            ) : (
              <div
                aria-hidden
                className="flex size-full select-none items-center justify-center text-xl font-medium tracking-tight text-muted-foreground"
              >
                {DATA.initials}
              </div>
            )}
          </div>
        </BlurFade>
      </section>

      <section id="about" className="flex flex-col gap-4">
        <BlurFade delay={STEP * 3}>
          <h2 className="text-lg font-semibold tracking-tight">About</h2>
        </BlurFade>
        <BlurFade delay={STEP * 4}>
          <div className="text-pretty leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-border hover:[&_a]:decoration-foreground [&_a]:transition-colors">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </BlurFade>
      </section>

      <section id="experience" className="flex flex-col gap-6">
        <BlurFade delay={STEP * 5}>
          <h2 className="text-lg font-semibold tracking-tight">Experience</h2>
        </BlurFade>
        <div className="flex flex-col gap-6">
          {DATA.work.map((job, index) => (
            <BlurFade key={job.company} delay={STEP * 6 + index * STEP}>
              <div className="flex items-start gap-3">
                <CompanyLogo company={job.company} logo={job.logo} />
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">{job.company}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {job.start} to {job.end}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {job.title} · {job.location}
                  </span>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="flex flex-col gap-6">
        <BlurFade delay={STEP * 9}>
          <h2 className="text-lg font-semibold tracking-tight">Tech Stack</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-2.5">
          {DATA.techStack.map((tech, index) => (
            <BlurFade key={tech.name} delay={STEP * 10 + index * STEP}>
              <div className="flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium">
                {"icon" in tech && tech.icon && (
                  <tech.icon className="size-5 shrink-0" />
                )}
                {tech.name}
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="projects" className="flex flex-col gap-6">
        <BlurFade delay={STEP * 19}>
          <h2 className="text-lg font-semibold tracking-tight">
            Selected Projects
          </h2>
        </BlurFade>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DATA.projects.map((project, index) => (
            <BlurFade key={project.title} delay={STEP * 20 + index * STEP}>
              <ProjectCard
                title={project.title}
                href={project.href}
                dates={project.dates}
                description={project.description}
                technologies={project.technologies}
                image={project.image}
                video={project.video}
                links={project.links}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="blog" className="flex flex-col gap-6">
        <BlurFade delay={STEP * 24}>
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Blog</h2>
            <Link
              href="/blog"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              All posts
            </Link>
          </div>
        </BlurFade>
        <div className="flex flex-col">
          {posts.map((post, index) => (
            <BlurFade key={post.slug} delay={STEP * 25 + index * STEP}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex items-baseline justify-between gap-4 border-b border-border py-3 first:pt-0 last:border-none"
              >
                <span className="font-medium transition-colors group-hover:text-muted-foreground">
                  {post.title}
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {formatDate(post.publishedAt)}
                </span>
              </Link>
            </BlurFade>
          ))}
        </div>
      </section>

      <BlurFade delay={STEP * 28}>
        <footer className="border-t border-border pt-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {DATA.name}
        </footer>
      </BlurFade>
    </main>
  );
}
