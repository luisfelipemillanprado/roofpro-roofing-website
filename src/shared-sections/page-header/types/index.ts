export interface HeroShowcaseProps {
  /* route aware CTA, already resolved to its label + destination */
  cta: { label: string; href: string };
  /* the central card's arrow, resolved the same way */
  cardCta: { label: string; href: string };
  /* shop heroes swap the product shots for finished projects */
  variant: "default" | "shop";
}

/* one resolved material teaser card */
interface HeroMaterialItem {
  key: string;
  image: string;
  linked: boolean;
  eyebrow: string;
  imageAlt: string;
  specs: string;
}

export interface HeroMaterialCardsProps {
  items: HeroMaterialItem[];
  href: string;
  linkAria: string;
}

export interface HeroMaterialCardProps {
  item: HeroMaterialItem;
  /* fan placement: 0 back left · 1 front center · 2 back right */
  position: number;
  href: string;
  linkAria: string;
}

export interface PageHeaderProps {
  titleLead: string;
  titleAccent: string;
  description: string;
  /* primary CTA target; defaults to the quote, the 404 leads home */
  primaryCta?: "upgrade" | "home";
  /* rotating ghost CTA target per page */
  secondaryCta: "services" | "projects" | "shop" | "work";
  /* background variant (paired src + alt); defaults to the shared image */
  image?: "default" | "shop";
  id?: string;
}

export interface HeroActionsProps {
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}

export interface AvailabilityBadgeProps {
  label: string;
}

export interface CustomerRatingProps {
  avatars: readonly string[];
  label: string;
}
