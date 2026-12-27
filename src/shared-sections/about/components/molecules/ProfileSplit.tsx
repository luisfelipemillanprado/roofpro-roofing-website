import type { ProfileSplitProps } from "@/shared-sections/about/types";

/* split band: framed media with floating badge + contact left, heading/points/stats/action right */
export const ProfileSplit = ({
  media,
  badge,
  contact,
  heading,
  points,
  stats,
  action,
}: ProfileSplitProps) => (
  /* side by side from lg, the photo starts level with the eyebrow, as the product page does */
  <div className="grid items-center gap-20 lg:grid-cols-2 lg:items-start lg:gap-13">
    {/* image side: stays in view while the copy scrolls past, as on the product page */}
    <div className="relative lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
      {/* frame owns the form: square 1:1, 4:3 on tablet, square again from lg */}
      <div className="aspect-square overflow-hidden rounded-media border border-line shadow-float sm:aspect-4/3 lg:aspect-square">
        {media}
      </div>

      {/* badge overhangs the top-right corner */}
      <div className="absolute top-7 -right-3">{badge}</div>

      {/* card straddles the image's bottom edge */}
      <div className="absolute bottom-0 left-6 translate-y-1/2">{contact}</div>
    </div>
    {/* copy side */}
    <div className="grid gap-7 text-center lg:text-left">
      {heading}
      {points}
      {/* stats and action take extra top margin beyond the gap for progressive spacing */}
      <div className="mt-2">{stats}</div>
      <div className="mt-2.5">{action}</div>
    </div>
  </div>
);
