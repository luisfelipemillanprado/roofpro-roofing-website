import type { SectionWrapperTone } from "@/common/section-wrapper/types";
import type { SocialMarkData } from "@/common/social-mark/types";

type TestimonialGroup = "company" | "services" | "projects" | "about";

export interface TestimonialsProps {
  variant: "viewAll" | "contact";
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
  group: TestimonialGroup; /* which testimonial set this page renders */
}

export interface TestimonialCardProps {
  avatar: string;
  quote: string;
  name: string;
  location: string;
  mark: SocialMarkData;
}

/* resolved per-card item for the list */
interface TestimonialCardItem extends Pick<TestimonialCardProps, "avatar" | "quote" | "name" | "location"> {
  key: string;
}

export interface TestimonialListProps {
  cards: TestimonialCardItem[];
  mark: SocialMarkData;
}
