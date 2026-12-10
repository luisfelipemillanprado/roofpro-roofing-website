"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Text } from "@/common/text/components/Text";
import { navCurrent } from "@/utils/helpers/nav";
import type { DesktopNavProps } from "@/layout/navbar/types";

/* desktop navigation: plain links; the current page's (or section's) link says so to screen readers */
export const DesktopNav = ({ navLinks }: DesktopNavProps) => {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-1 lg:grid lg:grid-flow-col">
      {navLinks.map((link) => (
        <Link
          key={link.key}
          href={link.href}
          aria-current={navCurrent(pathname, link.href)}
          className="rounded-full px-3.5 py-2"
        >
          <Text as="span" size="body" tone="muted" weight="medium" text={link.label} />
        </Link>
      ))}
    </nav>
  );
};
