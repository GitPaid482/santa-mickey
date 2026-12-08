import type { ReactNode } from "react";

interface RevealProps {
  className?: string;
  children: ReactNode;
}

/*
 * A plain block. It used to fade and slide in on scroll, but that happening on
 * every section made the page feel machine-made, so things now just sit there.
 */
export function Reveal({ className, children }: RevealProps) {
  return <div className={className}>{children}</div>;
}
