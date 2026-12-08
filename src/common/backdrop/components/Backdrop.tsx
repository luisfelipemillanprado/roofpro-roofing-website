import type { CSSProperties } from "react";
import { backdropsData } from "@/data/global/backdrops";
import type { BackdropPattern, BackdropProps } from "@/common/backdrop/types";

/* per artwork: mask size and repeat; fixed pixel sizes, ~9% up per breakpoint to a 2xl cap, so a tall section never zooms the art */
const masks: Record<BackdropPattern, string> = {
  /* one exact period: two octagonal tabs by two courses */
  octagonal:
    "mask-repeat mask-size-[132px_138px] sm:mask-size-[144px_150px] md:mask-size-[158px_165px] lg:mask-size-[173px_181px] xl:mask-size-[189px_197px] 2xl:mask-size-[207px_216px]",
  /* one exact period: two interlocking tiles by two courses */
  interlocking:
    "mask-repeat mask-size-[156px_138px] sm:mask-size-[171px_151px] md:mask-size-[187px_166px] lg:mask-size-[204px_181px] xl:mask-size-[223px_197px] 2xl:mask-size-[244px_216px]",
  /* two tabs across, six courses down */
  shingles:
    "mask-repeat mask-size-[214px_auto] sm:mask-size-[234px_auto] md:mask-size-[255px_auto] lg:mask-size-[279px_auto] xl:mask-size-[305px_auto] 2xl:mask-size-[333px_auto]",
  /* one exact period: two tiles across (the tile pitch falls between pixels), one course down */
  pantiles:
    "mask-repeat mask-size-[253px_auto] sm:mask-size-[277px_auto] md:mask-size-[304px_auto] lg:mask-size-[334px_auto] xl:mask-size-[366px_auto] 2xl:mask-size-[401px_auto]",
  /* one roof cut-out from the bottom-left, 20% taller than drawn (mobile more, so the chimneys stay in view) */
  roof: "mask-bottom-left mask-no-repeat mask-size-[640px_789px] sm:mask-size-[1040px_870px] lg:mask-size-[810px_678px]",
};

/* artwork on every other section (page css); each theme takes its own mask, so only that file downloads */
/* sections: text color in light, the muted surface in dark (a subtle shape); the footer roof keeps its white */
export const Backdrop = ({ pattern }: BackdropProps) => (
  <div
    aria-hidden="true"
    data-backdrop-layer
    className={`pointer-events-none absolute inset-0 z-behind mask-(--backdrop-dark) light:mask-(--backdrop-light) ${pattern === "roof" ? "bg-foreground opacity-6" : "bg-surface-muted light:bg-foreground light:opacity-7"} ${masks[pattern]}`}
    style={
      {
        "--backdrop-light": `url(${backdropsData[pattern].light})`,
        "--backdrop-dark": `url(${backdropsData[pattern].dark})`,
      } as CSSProperties
    }
  />
);
