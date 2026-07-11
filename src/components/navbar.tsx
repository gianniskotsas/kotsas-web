import Link from "next/link";
import { Dock, DockIcon } from "@/components/dock";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/portfolio";

const iconClass =
  "flex size-full items-center justify-center rounded-full text-muted-foreground transition-[color,background-color,transform] duration-150 ease-[var(--ease-out-strong)] hover:bg-accent hover:text-foreground active:scale-95";

export function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 px-4 pb-[env(safe-area-inset-bottom)]">
      <Dock className="dock-surface pointer-events-auto border border-border shadow-lg shadow-black/5 dark:shadow-black/30">
        {DATA.navbar.map((item) => (
          <Tooltip key={item.href}>
            <TooltipTrigger asChild>
              <Link href={item.href} aria-label={item.label}>
                <DockIcon>
                  <span className={iconClass}>
                    <item.icon className="size-1/2" strokeWidth={1.75} />
                  </span>
                </DockIcon>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="top">{item.label}</TooltipContent>
          </Tooltip>
        ))}
        <div aria-hidden className="mx-1 h-8 w-px self-center bg-border" />
        {Object.entries(DATA.social).map(([name, social]) => (
          <Tooltip key={name}>
            <TooltipTrigger asChild>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <DockIcon>
                  <span className={iconClass}>
                    <social.icon className="size-1/2" />
                  </span>
                </DockIcon>
              </a>
            </TooltipTrigger>
            <TooltipContent side="top">{social.name}</TooltipContent>
          </Tooltip>
        ))}
        <div aria-hidden className="mx-1 h-8 w-px self-center bg-border" />
        <Tooltip>
          <TooltipTrigger asChild>
            <DockIcon>
              <ModeToggle />
            </DockIcon>
          </TooltipTrigger>
          <TooltipContent side="top">Theme</TooltipContent>
        </Tooltip>
      </Dock>
    </div>
  );
}
