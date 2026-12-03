import clsx from "clsx";
import { Text } from "@/common/text/components/Text";
import { Title } from "@/common/title/components/Title";
import { Eyebrow } from "@/common/eyebrow/components/Eyebrow";
import type { SectionHeadingProps } from "@/common/section-header/types";

/* center: centered from sm; left: flush from sm; omit: flush from lg; banner keeps its accent alone */
export const SectionHeading = ({
  eyebrow,
  title,
  accent,
  description,
  size = "section",
  align,
  flushFrom,
  accentWrap,
}: SectionHeadingProps) => {
  const isCenter = align === "center";
  const centerUntilMd = align === "center-until-md";
  const firstWordUp = accentWrap === "first-word-up";
  /* flushFrom row heading forces the accent onto its own line at lg; center-until-md joins it only while centered */
  const defaultInline = flushFrom
    ? "until-lg"
    : isCenter
      ? true
      : centerUntilMd
        ? "until-md"
        : align === "left" && size === "banner"
          ? false
          : "until-lg";
  /* first-word-up flows from sm, so that word ends line 1 only when it fits */
  const accentInline = firstWordUp || defaultInline;

  return (
    /* gap-5.25 (not 5.5) absorbs the title's 1.3 half-leading, keeping the rhythm even */
    <div
      className={clsx(
        "grid grid-cols-1 justify-items-center gap-5.25",
        /* below sm the heading spans its row, so the eyebrow centers against the full width */
        "max-sm:w-full",
        /* a left heading clusters from sm, a center-until-md one from md; a stacked split keeps its eyebrow centered until lg */
        align === "left" && "sm:justify-items-start",
        centerUntilMd && "md:justify-items-start",
        !align && "lg:justify-items-start",
        /* the row heading goes left beside its button, and recenters at xl where the row ends */
        flushFrom && "md:max-xl:justify-items-start",
      )}
    >
      <Eyebrow text={eyebrow} />
      {/* title sets the width; description wraps within it, never wider */}
      <div
        className={clsx(
          "grid w-fit gap-5.25",
          /* first-word-up widens the title so that word fits beside the lead: 500px, 552px from lg */
          firstWordUp ? "sm:max-w-125 lg:max-w-138" : "sm:max-w-113",
          /* the banner title grows to 48px at lg, where its two lines need ~600px */
          !firstWordUp && (size === "banner" ? "lg:max-w-150" : "lg:max-w-126"),
          /* the copy hugs the start; only a centered heading hands the row its alignment back */
          "justify-self-start",
          (isCenter || centerUntilMd) && "sm:justify-self-auto",
          isCenter
            ? "text-left sm:text-center"
            : size === "banner"
              ? "text-center sm:text-left"
              : "text-left",
          centerUntilMd && "sm:max-md:text-center",
          flushFrom && "md:max-xl:text-left",
          /* a row heading recenters at xl: drop the cap so the title spans a single line */
          flushFrom && "xl:max-w-none",
        )}
      >
        <Title size={size} text={title} accent={accent} accentInline={accentInline} />
        {/* w-0 keeps the title as the sole width driver; min-w-full then fills it */}
        <div className="w-0 min-w-full">
          <Text size="lead" tone="muted" text={description} />
        </div>
      </div>
    </div>
  );
};
