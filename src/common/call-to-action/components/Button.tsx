import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { Link as IntlLink } from "@/i18n/navigation";
import { Text } from "@/common/text/components/Text";
import { PulseRing } from "@/common/animations/components/PulseRing";
import type { ButtonProps, ButtonSize, ButtonVariant } from "@/common/call-to-action/types";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary" /* main CTA — navbar quote, hero, highlighted plan */,
  secondary: "bg-secondary" /* section CTAs — most common */,
  ghost:
    "border border-line-control bg-glass-faint hover:bg-glass-medium desk-full:border-0 desk-full:ring-1 desk-full:ring-line-control desk-full:ring-inset" /* over hero imagery; an inset ring on desk-full keeps the others' height */,
};

const sizes: Record<ButtonSize, string> = {
  regular: "py-3 desk-full:py-3.5" /* 50px, 54px on the full-size desktop */,
  compact: "py-3" /* the navbar's, 50px inside its 72px bar */,
};

export const Button = ({
  href,
  children,
  variant = "primary",
  size = "regular",
  pulse = false,
}: ButtonProps) => {
  /* anchors → plain link; routes → locale-aware next-intl Link */
  const Link = href.startsWith("#") ? NextLink : IntlLink;
  return (
    <Link
      href={href}
      className={`group relative isolate inline-grid grid-flow-col items-center gap-2 rounded-full px-6 ${sizes[size]} transition-transform duration-300 hover:-translate-y-0.5 ${variants[variant]}`}
    >
      {/* ghost never pulses */}
      {pulse && variant !== "ghost" && <PulseRing color={variant} rounded />}
      <Text as="span" size="body" weight="semibold" tone="white" text={children} />
      <ArrowRight
        aria-hidden
        className="size-4 text-white transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
};
