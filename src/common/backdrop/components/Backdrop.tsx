import type { CSSProperties } from "react";
import { backdropsData } from "@/data/global/backdrops";
import type { BackdropPattern, BackdropProps } from "@/common/backdrop/types";

/* per artwork: mask size and repeat; fixed rem sizes, ~9% up per breakpoint to a 2xl cap, so a tall section never zooms the art */
const masks: Record<BackdropPattern, string> = {
  /* one exact period: two interlocking tiles by two courses, 12% shorter than drawn so the tile reads near square */
  interlocking:
    "mask-repeat mask-size-[9.75rem_7.5625rem] sm:mask-size-[10.6875rem_8.3125rem] md:mask-size-[11.6875rem_9.125rem] lg:mask-size-[12.75rem_9.9375rem] xl:mask-size-[13.9375rem_10.8125rem] 2xl:mask-size-[15.25rem_11.875rem]",
  /* two tabs across, six courses down, 20% narrower than drawn so the tab reads less elongated */
  shingles:
    "mask-repeat mask-size-[10.6875rem_17.25rem] sm:mask-size-[11.6875rem_18.875rem] md:mask-size-[12.75rem_20.5625rem] lg:mask-size-[13.9375rem_22.5rem] xl:mask-size-[15.25rem_24.625rem] 2xl:mask-size-[16.625rem_26.875rem]",
  /* one exact period: two tiles across (the tile pitch falls between pixels), one course down; a tile as wide as a shingle tab */
  pantiles:
    "mask-repeat mask-size-[11.0625rem_auto] sm:mask-size-[12.125rem_auto] md:mask-size-[13.3125rem_auto] lg:mask-size-[14.625rem_auto] xl:mask-size-[16rem_auto] 2xl:mask-size-[17.5625rem_auto]",
  /* one roof cut-out from the bottom-left, 20% taller than drawn (mobile more, so the chimneys stay in view) */
  roof: "mask-bottom-left mask-no-repeat mask-size-[40rem_49.3125rem] sm:mask-size-[65rem_54.375rem] lg:mask-size-[50.625rem_42.375rem]",
};

/* per artwork: the text color at a faint alpha, set so every pattern reads with the same presence (mean mask ink × alpha) */
const tints: Record<BackdropPattern, string> = {
  interlocking: "bg-foreground/7" /* 30% ink, the reference */,
  shingles: "bg-foreground/[6.1%]" /* 34.3% ink */,
  pantiles: "bg-foreground/[6.2%]" /* 33.9% ink */,
  roof: "bg-foreground/6" /* the footer's lone roof, in its white */,
};

/* artwork on every other section (page css); a tinted fill through the mask, no layer opacity */
export const Backdrop = ({ pattern }: BackdropProps) => (
  <div
    aria-hidden="true"
    data-backdrop-layer={pattern}
    className={`pointer-events-none absolute inset-0 z-behind mask-(--backdrop) ${tints[pattern]} ${masks[pattern]}`}
    style={{ "--backdrop": `url(${backdropsData[pattern]})` } as CSSProperties}
  />
);
