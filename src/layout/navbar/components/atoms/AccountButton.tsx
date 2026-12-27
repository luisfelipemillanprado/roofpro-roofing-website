import { UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";

/* account entry in the navbar; no action wired yet, so it renders on the server */
export const AccountButton = () => {
  const t = useTranslations("navbar");

  return (
    <button
      type="button"
      aria-label={t("account")}
      className="group grid size-10 place-items-center rounded-control border border-line bg-eclipse"
    >
      <UsersRound
        aria-hidden
        className="size-4.5 text-foreground transition-colors group-hover:text-primary"
      />
    </button>
  );
};
