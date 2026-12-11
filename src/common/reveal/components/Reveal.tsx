"use client";

import clsx from "clsx";
import type { CSSProperties } from "react";
import { useRevealOnScroll } from "@/utils/hooks/viewport/useRevealOnScroll";
import type { RevealProps } from "@/common/reveal/types";

/* client scroll reveal wrapper; children stay server rendered */
export const Reveal = ({ children, motion = "fadeUp", tempo, order = 0, fill = false }: RevealProps) => {
  const { ref, shown } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      data-reveal={motion}
      data-tempo={tempo}
      className={clsx(shown && "is-visible", fill && "grid h-full")}
      style={order ? ({ "--reveal-order": order } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};
