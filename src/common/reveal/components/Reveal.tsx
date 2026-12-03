"use client";

import { useRevealOnScroll } from "@/utils/hooks/viewport/useRevealOnScroll";
import type { RevealProps } from "@/common/reveal/types";

/* client scroll reveal wrapper; children stay server rendered */
export const Reveal = ({ children, delay = 0 }: RevealProps) => {
  const { ref, shown } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      data-reveal
      className={shown ? "is-visible" : undefined}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
};
