import type { PulseColor, PulseRingProps } from "@/common/animations/types";

/* staggered ring delays */
const LAYERS = [0, 0.7, 1.4];

/* fill color per key */
const glow: Record<PulseColor, string> = {
  primary: "bg-primary",
  malachite: "bg-malachite",
};

/* expanding, fading rings — host must be relative isolate (scopes the z-behind) */
export const PulseRing = ({ color, rounded }: PulseRingProps) => (
  /* the size container the layers read the control's width and height from */
  <span aria-hidden className="@container-size absolute inset-0 z-behind">
    {LAYERS.map((delay) => (
      <span
        key={delay}
        style={{ animationDelay: `${delay}s` }}
        className={`absolute inset-0 animate-soft-pulse opacity-0 ${
          rounded ? "rounded-full" : "rounded-control"
        } ${glow[color]}`}
      />
    ))}
  </span>
);
