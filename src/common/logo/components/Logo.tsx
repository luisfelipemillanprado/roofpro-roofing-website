import { getTranslations } from "next-intl/server";
import { Media } from "@/common/media/components/Media";
import { layoutData } from "@/data/global/layout";
import { Link } from "@/i18n/navigation";

const { logo } = layoutData;

/* Logo badge + wordmark */
export const Logo = async () => {
  const t = await getTranslations("navbar");

  return (
    <Link
      href={logo.href}
      className="inline-grid grid-flow-col items-center gap-2.5 font-display text-xl font-extrabold text-foreground"
      aria-label={t("logoLabel", { name: logo.name })}
    >
      <span className="size-10">
        <Media src={logo.src} alt="" shape="fill" kind="logo" sizes="2.5rem" />
      </span>
      <span>{logo.name}</span>
    </Link>
  );
};
