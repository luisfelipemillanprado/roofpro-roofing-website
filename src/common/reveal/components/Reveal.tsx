"use client";

import clsx from "clsx";
import type { CSSProperties } from "react";
import { useRevealOnScroll } from "@/utils/hooks/viewport/useRevealOnScroll";
import type { RevealProps } from "@/common/reveal/types";

/* client scroll reveal wrapper; children stay server rendered */
export const Reveal = ({
  children,
  motion = "fadeUp",
  hero = false,
  order = 0,
  fill = false,
  skip = false,
}: RevealProps) => {
  const { ref, shown } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      data-reveal={skip ? undefined : motion}
      data-hero={hero || undefined}
      className={clsx(shown && "is-visible", fill && "grid h-full")}
      style={order ? ({ "--reveal-order": order } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};
