import { Text } from "@/common/text/components/Text";
import type { ServiceStepsProps } from "@/features/service-detail/types";

/* numbered steps, each as tall as a pill so both lists share their rows; the list carries the order for screen readers */
export const ServiceSteps = ({ items }: ServiceStepsProps) => (
  <ol className="grid content-start gap-6 max-lg:gap-y-7">
    {items.map((item, index) => (
      <li
        key={item}
        className="grid grid-cols-[auto_1fr] items-center gap-3 border-y border-transparent py-1.5"
      >
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-primary">
          <Text as="span" size="note" tone="white" weight="bold" text={String(index + 1)} />
        </span>
        <Text as="span" size="body" text={item} />
      </li>
    ))}
  </ol>
);
