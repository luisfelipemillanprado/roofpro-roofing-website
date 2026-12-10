import type { CSSProperties } from "react";
import { backdropsData } from "@/data/global/backdrops";
import type { BackdropPattern, BackdropProps } from "@/common/backdrop/types";

/* per artwork: mask size and repeat; fixed pixel sizes, ~9% up per breakpoint to a 2xl cap, so a tall section never zooms the art */
const masks: Record<BackdropPattern, string> = {
  /* one exact period: two octagonal tabs by two courses, 12% shorter than drawn like about's tiles */
  octagonal:
    "mask-repeat mask-size-[132px_121px] sm:mask-size-[144px_132px] md:mask-size-[158px_145px] lg:mask-size-[173px_159px] xl:mask-size-[189px_173px] 2xl:mask-size-[207px_190px]",
  /* one exact period: two interlocking tiles by two courses, 12% shorter than drawn so the tile reads near square */
  interlocking:
    "mask-repeat mask-size-[156px_121px] sm:mask-size-[171px_133px] md:mask-size-[187px_146px] lg:mask-size-[204px_159px] xl:mask-size-[223px_173px] 2xl:mask-size-[244px_190px]",
  /* two tabs across, six courses down, 20% narrower than drawn so the tab reads less elongated */
  shingles:
    "mask-repeat mask-size-[171px_276px] sm:mask-size-[187px_302px] md:mask-size-[204px_329px] lg:mask-size-[223px_360px] xl:mask-size-[244px_394px] 2xl:mask-size-[266px_430px]",
  /* one exact period: two tiles across (the tile pitch falls between pixels), one course down; a tile as wide as a shingle tab */
  pantiles:
    "mask-repeat mask-size-[177px_auto] sm:mask-size-[194px_auto] md:mask-size-[213px_auto] lg:mask-size-[234px_auto] xl:mask-size-[256px_auto] 2xl:mask-size-[281px_auto]",
  /* one roof cut-out from the bottom-left, 20% taller than drawn (mobile more, so the chimneys stay in view) */
  roof: "mask-bottom-left mask-no-repeat mask-size-[640px_789px] sm:mask-size-[1040px_870px] lg:mask-size-[810px_678px]",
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
