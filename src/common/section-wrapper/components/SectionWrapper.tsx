import clsx from "clsx";
import { Backdrop } from "@/common/backdrop/components/Backdrop";
import type { SectionWrapperProps, SectionWrapperTone } from "@/common/section-wrapper/types";

/* section wrapper — the surface tone and an optional backdrop vary */
const tones: Record<SectionWrapperTone, string> = {
  base: "bg-surface-base" /* white */,
  muted: "bg-surface-muted" /* mist, a near-white grey */,
};

/* clip, not hidden: a hidden overflow would turn the section into a scroller and break sticky columns */
export const SectionWrapper = ({ children, tone = "base", id, backdrop }: SectionWrapperProps) => (
  <section
    id={id}
    data-backdrop={backdrop}
    className={clsx(
      tones[tone],
      "py-18 lg:py-28 desk-full:py-29.5",
      backdrop && "relative isolate overflow-clip",
    )}
  >
    {/* alternate mounts both artworks; the page css keeps the one its position calls for */}
    {backdrop === "alternate" ? (
      <>
        <Backdrop pattern="shingles" />
        <Backdrop pattern="interlocking" />
      </>
    ) : (
      backdrop && <Backdrop pattern={backdrop} />
    )}
    {children}
  </section>
);
