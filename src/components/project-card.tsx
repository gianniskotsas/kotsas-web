import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

interface ProjectLink {
  type: string;
  href: string;
}

interface ProjectCardProps {
  title: string;
  href: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  image?: string;
  video?: string;
  links?: readonly ProjectLink[];
  className?: string;
}

const linkIcon: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  Website: Globe,
  Source: Icons.github,
};

export function ProjectCard({
  title,
  href,
  dates,
  description,
  technologies,
  image,
  video,
  links,
  className,
}: ProjectCardProps) {
  return (
    <div
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border transition-[border-color] duration-200 ease-[var(--ease-out-strong)] hover:border-foreground/30",
        className
      )}
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={title}
          className="absolute inset-0 z-0 block"
        >
          {video ? (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="size-full object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
            />
          ) : image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
            />
          ) : (
            <div
              aria-hidden
              className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-accent"
            >
              <span className="text-sm font-medium tracking-tight text-muted-foreground">
                {title}
              </span>
            </div>
          )}
        </a>
        {links && links.length > 0 && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-end gap-1.5 p-2.5">
            {links.map((link) => {
              const Icon = linkIcon[link.type] ?? Globe;
              return (
                <a
                  key={link.type}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto flex items-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-xs font-medium text-background transition-transform duration-150 ease-[var(--ease-out-strong)] active:scale-95"
                >
                  <Icon aria-hidden className="size-3" />
                  {link.type}
                </a>
              );
            })}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/title flex items-center gap-1.5 font-medium"
          >
            {title}
            <ArrowUpRight
              aria-hidden
              className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition-[opacity,transform] duration-200 ease-[var(--ease-out-strong)] group-hover/title:translate-x-0 group-hover/title:opacity-100"
            />
          </a>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {dates}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
