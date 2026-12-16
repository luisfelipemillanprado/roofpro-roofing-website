import type { StarsProps } from "@/common/stars/types";

/* strip width per star count: 1rem stars 0.25rem apart, the old five-icon grid */
const widths: Record<number, string> = { 1: "w-4", 2: "w-9", 3: "w-14", 4: "w-19", 5: "w-24" };

/* five stars, filled up to the rounded rating: two masked strips, not five svgs, keep the html light */
export const Stars = ({ rating = 5 }: StarsProps) => {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));

  return (
    <span aria-hidden className="inline-grid grid-flow-col gap-1">
      {filled > 0 && <span className={`h-4 bg-primary mask-star ${widths[filled]}`} />}
      {filled < 5 && <span className={`h-4 bg-foreground-muted mask-star-outline ${widths[5 - filled]}`} />}
    </span>
  );
};
