import type { SectionWrapperTone } from "@/common/section-wrapper/types";
import type { projectsData } from "@/data/shared-sections/projects";

export interface ProjectsProps {
  variant: "viewAll" | "contact";
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
  limit?: number;
  offset?: number; /* skip items so about can show a different six than home */
  service?: keyof typeof projectsData.byService; /* service detail: that service's six jobs instead of a slice */
}
