import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import {
  AnthropicIcon,
  HuaweiIcon,
  McpServerIcon,
  NextjsIcon,
  NodejsIcon,
  PostgresqlIcon,
  PythonIcon,
  ShadcnUiIcon,
  TanStackIcon,
  TypescriptIcon,
} from "@/components/tech-icons";

// TODO: content below reflects confirmed real history and a curated
// project list as of 2026-07-11. Edit freely as things change.
export const DATA = {
  name: "Giannis Kotsakiachidis",
  initials: "GK",
  avatarUrl: "/images/profile.jpeg",
  url: "https://kotsas.com", // TODO: your domain
  location: "Netherlands", // TODO: your location
  description:
    "Solutions Engineer at Palm. I ship minimal, open-source tools for the problems I run into myself.",
  summary:
    "I'm a Solutions Engineer at [Palm](https://usepalm.com). Outside of that, I like shipping open-source tools for problems I notice in my own day-to-day, more often my own than anyone else's. I have a soft spot for minimal, no-frills design.",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  social: {
    GitHub: {
      name: "GitHub",
      url: "https://github.com/gianniskotsas",
      icon: Icons.github,
    },
    LinkedIn: {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/gianniskotsas/",
      icon: Icons.linkedin,
    },
    X: {
      name: "X",
      url: "https://x.com/gianniskotsas_",
      icon: Icons.x,
    },
  },
  work: [
    {
      company: "Palm",
      title: "Solutions Engineer",
      location: "Amsterdam, NL",
      start: "Nov 2025",
      end: "Present",
      logo: "/companies/palm.jpeg" as string | ComponentType<SVGProps<SVGSVGElement>>,
    },
    {
      company: "Huawei Nederland",
      title: "Product Manager",
      location: "Netherlands",
      start: "Oct 2023",
      end: "Jul 2025",
      // Icon-only vector (not the /public/companies/huawei.webp lockup),
      // since the full lockup with wordmark doesn't fit a small avatar.
      logo: HuaweiIcon as string | ComponentType<SVGProps<SVGSVGElement>>,
    },
    {
      company: "STIL B.V.",
      title: "Business Developer & Marketeer",
      location: "Delft, NL",
      start: "Sep 2021",
      end: "Apr 2023",
      logo: "/companies/stil.jpeg" as string | ComponentType<SVGProps<SVGSVGElement>>,
    },
  ],
  // TODO: pick 5 to 9 that best represent you.
  techStack: [
    { name: "Next.js", icon: NextjsIcon },
    { name: "TypeScript", icon: TypescriptIcon },
    { name: "Python", icon: PythonIcon },
    { name: "Node.js", icon: NodejsIcon },
    { name: "PostgreSQL", icon: PostgresqlIcon },
    { name: "MCP", icon: McpServerIcon },
    { name: "Claude SDK", icon: AnthropicIcon },
    { name: "TanStack Table", icon: TanStackIcon },
    { name: "shadcn/ui", icon: ShadcnUiIcon },
  ],
  projects: [
    // Drop a hero image or short looped video at /public/projects/<file> and
    // reference it below (`video` takes priority over `image` if both are
    // set); omit both to fall back to a plain gradient tile. `links` renders
    // as small badges over the media, e.g. Website / Source.
    {
      title: "Syllogic",
      href: "https://syllogic.ai",
      dates: "2024 to Present",
      image: "/projects/syllogic.webp" as string | undefined,
      video: undefined as string | undefined, // e.g. "/projects/syllogic.mp4"
      description:
        "Self-hosted personal finance app with bank and brokerage sync, AI-powered categorization, and a native MCP server so you can ask Claude about your money directly. Built and launched on Product Hunt.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "MCP"],
      links: [
        { type: "Website", href: "https://syllogic.ai" },
        { type: "Source", href: "https://github.com/syllogic-ai/syllogic" },
      ],
    },
    {
      title: "Veevo",
      href: "https://getveevo.com",
      dates: "Public beta",
      image: "/projects/veevo.png" as string | undefined,
      video: undefined as string | undefined, // e.g. "/projects/veevo.mp4"
      description:
        "AI-generated branded charts and reports through MCP. Configure a brand kit once, then generate on-brand visuals and full reports anywhere you talk to Claude.",
      technologies: ["Next.js", "TypeScript", "MCP"],
      links: [{ type: "Website", href: "https://getveevo.com" }],
    },
    {
      title: "Kotsas UI",
      href: "https://ui.kotsas.com",
      dates: "2026",
      image: undefined as string | undefined, // e.g. "/projects/kotsas-ui.jpg"
      video: undefined as string | undefined, // e.g. "/projects/kotsas-ui.mp4"
      description:
        "An AG-Grid-style grouped data table distributed as a copy-paste shadcn registry component: row drill-down, drag-and-drop dimension grouping, and Airtable-style filter groups, built on TanStack Table v8.",
      technologies: ["TypeScript", "TanStack Table", "shadcn/ui"],
      links: [
        { type: "Website", href: "https://ui.kotsas.com" },
        {
          type: "Source",
          href: "https://github.com/gianniskotsas/react-pivot-table",
        },
      ],
    },
    {
      title: "Debutism",
      href: "https://debutism.com",
      dates: "2025 to Present",
      image: "/projects/debutism.png" as string | undefined,
      video: undefined as string | undefined, // e.g. "/projects/debutism.mp4"
      description:
        "A daily newsletter surfacing the most successful Product Hunt launches, built and run solo for tech early adopters.",
      technologies: ["Next.js", "TypeScript"],
      links: [{ type: "Website", href: "https://debutism.com" }],
    },
  ],
} as const;
