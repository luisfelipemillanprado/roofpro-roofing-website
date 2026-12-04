import type { CSSProperties } from "react";
import { backdropsData } from "@/data/global/backdrops";
import type { BackdropPattern, BackdropProps } from "@/common/backdrop/types";

/* per artwork: mask size and repeat; fixed pixel sizes, so a tall section never zooms the art */
const masks: Record<BackdropPattern, string> = {
  /* one exact period: two octagonal tabs by two courses */
  octagonal: "mask-repeat mask-size-[132px_138px] lg:mask-size-[207px_216px]",
  /* one exact period: two interlocking tiles by two courses */
  interlocking: "mask-repeat mask-size-[156px_138px] lg:mask-size-[244px_216px]",
  /* two tabs across, six courses down */
  shingles: "mask-repeat mask-size-[214px_auto] lg:mask-size-[333px_auto]",
  /* one exact period: two tiles across (the tile pitch falls between pixels), one course down */
  pantiles: "mask-repeat mask-size-[253px_auto] lg:mask-size-[401px_auto]",
  /* a single roof cut-out on the footer's bottom-left corner, 20% taller than drawn so it climbs higher */
  roof: "mask-bottom-left mask-no-repeat mask-size-[430px_360px] lg:mask-size-[810px_678px]",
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
