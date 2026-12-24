import { Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Logo } from "@/common/logo/components/Logo";
import { Button } from "@/common/call-to-action/components/Button";
import { Text } from "@/common/text/components/Text";
import { AccountButton } from "@/layout/navbar/components/atoms/AccountButton";
import { LanguageSwitch } from "@/layout/navbar/components/atoms/LanguageSwitch";
import { DesktopNav } from "@/layout/navbar/components/molecules/DesktopNav";
import { MobileMenu } from "@/layout/navbar/components/molecules/MobileMenu";
import { Container } from "@/common/container/components/Container";
import { layoutData } from "@/data/global/layout";
import type { NavLink } from "@/layout/navbar/types";

const { navbar } = layoutData;

export const Navbar = async () => {
  const t = await getTranslations("navbar");

  /* attach the translated label to each link by its key */
  const navLinks: NavLink[] = navbar.links.map((link) => ({
    ...link,
    label: t(`links.${link.key}`),
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-overlay theme-dark shadow-raise">
      {/* skip link: parked above the viewport until focus brings it in; a plain anchor moves the tab start */}
      <a
        href={navbar.skipHref.href}
        className="absolute top-0 left-3 z-overlay -translate-y-full rounded-full bg-primary px-6 py-3 focus:translate-y-3"
      >
        <Text as="span" size="body" weight="semibold" tone="white" text={t(navbar.skipHref.key)} />
      </a>

      {/* blur as a sibling layer so the menu's own backdrop-blur isn't trapped */}
      <div className="absolute inset-0 z-behind bg-surface-panel/90 backdrop-blur-md" />
      <Container>
        <div className="grid h-header grid-flow-col items-center justify-between py-3">
          <Logo />

          <DesktopNav navLinks={navLinks} />

          <div className="grid grid-flow-col items-center gap-2 sm:gap-2.5 lg:gap-3">
            {/* phone, a tel link like the footer's — xl only */}
            <a href={navbar.phoneHref} className="hidden items-center gap-2 xl:grid xl:grid-flow-col">
              <span className="grid size-9 place-items-center rounded-full border border-line bg-eclipse">
                <Phone aria-hidden className="size-4 text-primary" />
              </span>
              <Text as="span" size="body" tone="default" weight="semibold" text={navbar.phone} />
            </a>

            {/* lang + account — shared, always visible */}
            <LanguageSwitch />
            <AccountButton />

            {/* hamburger — mobile only (lg:hidden lives on its trigger) */}
            <MobileMenu navLinks={navLinks} menuId={navbar.menuId} toggleMenuLabel={t("toggleMenu")} />

            {/* from sm; wrapper owns visibility so the link keeps its own display */}
            <div className="max-sm:hidden">
              <Button href={navbar.ctaHref.href} variant="primary" size="compact" pulse>
                {t(navbar.ctaHref.key)}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};
