import type { CSSProperties } from "react";
import { backdropsData } from "@/data/global/backdrops";
import type { BackdropPattern, BackdropProps } from "@/common/backdrop/types";

/* per artwork: mask size and repeat; fixed rem sizes, ~9% up per breakpoint to a 2xl cap, so a tall section never zooms the art */
const masks: Record<BackdropPattern, string> = {
  /* one exact period: two octagonal tabs by two courses, 12% shorter than drawn like about's tiles */
  octagonal:
    "mask-repeat mask-size-[8.25rem_7.5625rem] sm:mask-size-[9rem_8.25rem] md:mask-size-[9.875rem_9.0625rem] lg:mask-size-[10.8125rem_9.9375rem] xl:mask-size-[11.8125rem_10.8125rem] 2xl:mask-size-[12.9375rem_11.875rem]",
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

/* artwork on every other section (page css); each theme takes its own mask, so only that file downloads */
/* sections: text color in light, a notch below the muted surface in dark (closer to light); the footer roof keeps its white */
export const Backdrop = ({ pattern }: BackdropProps) => (
  <div
    aria-hidden="true"
    data-backdrop-layer
    className={`pointer-events-none absolute inset-0 z-behind mask-(--backdrop-dark) light:mask-(--backdrop-light) ${pattern === "roof" ? "bg-foreground opacity-6" : "bg-coal light:bg-foreground light:opacity-7"} ${masks[pattern]}`}
    style={
      {
        "--backdrop-light": `url(${backdropsData[pattern].light})`,
        "--backdrop-dark": `url(${backdropsData[pattern].dark})`,
      } as CSSProperties
    }
  />
);
