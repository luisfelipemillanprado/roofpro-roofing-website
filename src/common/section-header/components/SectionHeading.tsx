import clsx from "clsx";
import { Text } from "@/common/text/components/Text";
import { Title } from "@/common/title/components/Title";
import { Eyebrow } from "@/common/eyebrow/components/Eyebrow";
import type { TitleLines } from "@/common/title/types";
import type { SectionHeadingLayout, SectionHeadingProps } from "@/common/section-header/types";

/* where the eyebrow leaves the center; beside media the heading hugs its title until lg */
const roots: Record<SectionHeadingLayout, string> = {
  /* left beside its CTA, recentered at xl */
  header: "md:max-xl:justify-items-start",
  pitch: "md:justify-items-start",
  profile: "max-lg:w-fit max-lg:justify-self-start lg:justify-items-start",
  product: "max-lg:w-fit max-lg:justify-self-start lg:justify-items-start",
  banner: "sm:justify-items-start",
};

/* where the copy leaves the left; a width cap only where the title flows */
const blocks: Partial<Record<SectionHeadingLayout, string>> = {
  /* centered 640–767 (title wrapping inside 452px) and from xl */
  header: "sm:justify-self-auto sm:max-md:max-w-113 sm:max-md:text-center xl:text-center",
  pitch: "sm:justify-self-auto sm:max-md:text-center",
  /* short titles keep a readable copy width beside the media */
  product: "lg:min-w-105",
  banner: "max-sm:text-center",
};

/* where each title breaks its lines; product and banner keep the accent on its own line */
const linePlans: Partial<Record<SectionHeadingLayout, TitleLines>> = {
  header: "rise-lg-flow-sm-xl",
  pitch: "rise-sm",
  profile: "rise-sm-md-xl",
};

export const SectionHeading = ({
  eyebrow,
  title,
  accent,
  rise,
  description,
  layout,
}: SectionHeadingProps) => (
  /* gap-5.25 (not 5.5) absorbs the title's 1.3 half-leading, keeping the rhythm even */
  <div
    className={clsx(
      "grid grid-cols-1 justify-items-center gap-5.25",
      /* below sm every heading hugs its title, so the eyebrow centers on it */
      "max-sm:w-fit max-sm:justify-self-start",
      roots[layout],
    )}
  >
    <Eyebrow text={eyebrow} />
    <div className={clsx("grid w-fit gap-5.25 justify-self-start text-left", blocks[layout])}>
      <Title
        size={layout === "banner" ? "banner" : "section"}
        text={title}
        accent={accent}
        rise={rise}
        lines={linePlans[layout]}
      />
      {/* w-0 keeps the title as the sole width driver; min-w-full then fills it */}
      <div className="w-0 min-w-full">
        <Text size="lead" tone="muted" text={description} />
      </div>
    </div>
  </div>
);
