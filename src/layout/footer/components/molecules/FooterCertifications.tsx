import { Media } from "@/common/media/components/Media";
import type { FooterCertificationsProps } from "@/layout/footer/types";

/* trust badge row: certification logos, image only and non-interactive */
export const FooterCertifications = ({ items }: FooterCertificationsProps) => (
  <div className="grid grid-flow-col justify-start gap-3">
    {items.map(({ key, label, image }) => (
      <span key={key} className="size-15">
        <Media src={image} alt={label} shape="fill" kind="mark" sizes="3.75rem" />
      </span>
    ))}
  </div>
);
