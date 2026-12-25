"use client"; /* client by design; counterpart to the server link Button */

import { ArrowRight } from "lucide-react";
import { Text } from "@/common/text/components/Text";
import { PulseRing } from "@/common/animations/components/PulseRing";
import type { ActionButtonProps } from "@/common/call-to-action/types";

export const ActionButton = ({ label, disabled = false, pulse = false }: ActionButtonProps) => (
  <button
    type="submit"
    disabled={disabled}
    className="group relative isolate inline-grid grid-flow-col items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 transition-all duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-70"
  >
    {/* the CTA pulse, paused while the form is sending */}
    {pulse && !disabled && <PulseRing color="primary" rounded />}
    <Text as="span" size="body" weight="semibold" tone="white" text={label} />
    <ArrowRight className="size-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
  </button>
);
