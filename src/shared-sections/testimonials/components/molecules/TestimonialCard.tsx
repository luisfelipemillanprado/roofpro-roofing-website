import { Quote } from "lucide-react";
import { Avatar } from "@/common/avatar/components/Avatar";
import { SocialMark } from "@/common/social-mark/components/SocialMark";
import { Stars } from "@/common/stars/components/Stars";
import { Text } from "@/common/text/components/Text";
import type { TestimonialCardProps } from "@/shared-sections/testimonials/types";

export const TestimonialCard = ({ avatar, quote, name, location, mark }: TestimonialCardProps) => (
  <figure className="grid h-full grid-rows-[auto_1fr_auto] gap-5 rounded-card border border-line bg-surface-panel p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
    <div className="grid grid-flow-col items-center justify-between">
      <Stars />
      <Quote className="size-8 fill-quote-mark text-quote-mark" />
    </div>
    <blockquote>
      <Text size="body" tone="muted" text={`“${quote}”`} />
    </blockquote>
    <figcaption className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-t border-line pt-5">
      {/* the name sits beside it, so the photo stays silent */}
      <Avatar src={avatar} alt="" />
      <div className="grid min-w-0">
        <Text size="body" weight="bold" truncate text={name} />
        <Text size="body" tone="muted" truncate text={location} />
      </div>
      <SocialMark mark={mark} />
    </figcaption>
  </figure>
);
