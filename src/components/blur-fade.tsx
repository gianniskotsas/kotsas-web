import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

// Entrance reveal: fade + slight rise + blur via CSS @starting-style, so it
// is server-rendered, needs no JS, and never leaves content hidden.
export function BlurFade({ children, className, delay = 0 }: BlurFadeProps) {
  return (
    <div
      className={cn("blur-fade", className)}
      style={{ "--enter-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
