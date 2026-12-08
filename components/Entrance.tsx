"use client";

import { motion, type TargetAndTransition, type Transition } from "motion/react";
import type { ReactNode } from "react";
import { useEntered } from "@/lib/entered";

interface EntranceProps {
  /** Which element to render. */
  as?: "div" | "span";
  className?: string;
  /** Where the element waits while the grown-up question is still up. */
  from: TargetAndTransition;
  /** Where it lands once the visitor is in. */
  to: TargetAndTransition;
  transition?: Transition;
  children: ReactNode;
}

/*
 * An opening animation that waits for the visitor to get past the grown-up
 * question (see lib/entered.ts), so it plays as the site is revealed.
 */
export function Entrance({ as = "div", className, from, to, transition, children }: EntranceProps) {
  const entered = useEntered();
  const Tag = as === "span" ? motion.span : motion.div;

  return (
    <Tag className={className} initial={from} animate={entered ? to : from} transition={transition}>
      {children}
    </Tag>
  );
}
