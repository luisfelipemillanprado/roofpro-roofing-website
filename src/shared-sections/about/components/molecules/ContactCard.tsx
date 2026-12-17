import { Phone } from "lucide-react";
import { Text } from "@/common/text/components/Text";
import type { ContactCardProps } from "@/shared-sections/about/types";

/* About contact card: phone icon + label + number, the whole card one tel link */
export const ContactCard = ({ label, phone, href }: ContactCardProps) => (
  <a
    href={href}
    className="grid grid-flow-col items-center justify-start gap-3 rounded-badge bg-eclipse px-5 py-4 theme-dark shadow-float"
  >
    <span className="grid size-11 place-items-center rounded-full bg-primary">
      <Phone className="size-5 text-white" aria-hidden />
    </span>
    <span className="grid gap-1.5">
      <Text as="span" size="caption" tone="muted" weight="semibold" tracking="subtle" text={label} />
      <Text as="span" size="body" tone="default" weight="bold" tracking="subtle" text={phone} />
    </span>
  </a>
);
