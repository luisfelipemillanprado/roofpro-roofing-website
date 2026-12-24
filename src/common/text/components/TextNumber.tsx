import type { TextNumberProps, TextNumberSize } from "@/common/text/types";

/* number size per tier */
const sizes: Record<TextNumberSize, string> = {
  base: "text-body leading-relaxed" /* inline numbers: rating badges (testimonials, services, projects, products) */,
  price: "text-price leading-tight" /* product card price */,
  stat: "text-xl" /* 20px — pitch stats (all variants) + service-detail process stats */,
  headline: "text-headline sm:text-3xl" /* 30px from sm — About stats */,
  display: "text-figure" /* shop price, About years */,
  banner:
    "text-banner-lg" /* ~44px (45→47 on desk-full) — the service detail years tile, shown from lg only */,
};

export const TextNumber = ({ as: Tag = "span", size = "stat", text }: TextNumberProps) => (
  <Tag className={`font-extrabold ${sizes[size]} text-foreground`}>{text}</Tag>
);
