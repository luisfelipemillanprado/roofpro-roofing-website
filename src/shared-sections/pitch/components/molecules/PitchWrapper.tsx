import type { PitchWrapperProps } from "@/shared-sections/pitch/types";

/* two column band from xl: sticky pitch column left, content right; below it the content runs full width */
export const PitchWrapper = ({ heading, stats, action, children }: PitchWrapperProps) => (
  <div className="grid items-start gap-13 xl:grid-cols-[0.9fr_1.1fr]">
    {/* stacked and centered until md; md–lg: heading and action left, stats beside; lg–xl: heading left, action over stats */}
    <div className="grid gap-9 md:max-xl:mr-5 md:max-xl:grid-cols-[1fr_auto] md:max-xl:items-start lg:max-xl:gap-x-16 lg:max-xl:gap-y-10 xl:sticky xl:top-28 lg:max-xl:[&>*:first-child]:row-span-2 lg:max-xl:[&>*:first-child]:self-center">
      {heading}
      {/* stacked: centered under the heading from sm; beside it md–xl, its whole height on md, under the action lg–xl */}
      <div className="sm:max-md:justify-self-center md:max-xl:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 lg:max-xl:row-start-2 lg:max-xl:self-start">
        {stats}
      </div>
      {/* under the heading on md, over the stats lg–xl, at their right edge */}
      <div className="mt-2 grid justify-center md:max-lg:col-start-1 md:max-lg:row-start-2 md:max-lg:justify-start lg:max-xl:col-start-2 lg:max-xl:row-start-1 lg:max-xl:mt-0 lg:max-xl:justify-end lg:max-xl:self-end xl:justify-start">
        {action}
      </div>
    </div>
    {children}
  </div>
);
