"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode } from "react";

const BASE_SIZE = 40;
const MAGNIFICATION = 56;
const DISTANCE = 110;
// Snappy, critically-damped-feeling spring for the magnification
const SPRING = { mass: 0.1, stiffness: 170, damping: 14 };

interface DockContextValue {
  mouseX: MotionValue<number>;
  reduced: boolean;
}

const DockContext = createContext<DockContextValue | null>(null);

export function Dock({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const mouseX = useMotionValue(Infinity);
  const reduced = useReducedMotion() ?? false;

  return (
    <DockContext.Provider value={{ mouseX, reduced }}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        role="navigation"
        aria-label="Main"
        className={cn(
          "mx-auto flex h-14 w-max items-end gap-2 overflow-visible rounded-full p-2",
          className
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

export function DockIcon({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const context = useContext(DockContext);
  if (!context) throw new Error("DockIcon must be used within a Dock");
  const { mouseX, reduced } = context;

  const distanceFromPointer = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const size = useSpring(
    useTransform(
      distanceFromPointer,
      [-DISTANCE, 0, DISTANCE],
      [BASE_SIZE, MAGNIFICATION, BASE_SIZE]
    ),
    SPRING
  );

  return (
    <motion.div
      ref={ref}
      style={reduced ? { width: BASE_SIZE, height: BASE_SIZE } : { width: size, height: size }}
      className={cn(
        "flex aspect-square shrink-0 items-center justify-center rounded-full",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
