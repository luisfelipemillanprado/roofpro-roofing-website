import type { servicesData } from "@/data/shared-sections/services";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

/* every service slug key */
type ServiceDetailKey = (typeof servicesData.items)[number]["key"];

/* service overview: the about band for one service, its chrome (badge, contact, stats) from about */
export interface ServiceOverviewProps {
  serviceKey: ServiceDetailKey;
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
}
