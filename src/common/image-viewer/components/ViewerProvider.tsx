"use client";

import { createContext, use, useState } from "react";
import dynamic from "next/dynamic";
import { Expand } from "lucide-react";
import { IconButton } from "@/common/call-to-action/components/IconButton";
import { useIdlePreload } from "@/utils/hooks/idle/useIdlePreload";
import type { ViewerProviderProps, ViewerExpandButtonProps } from "@/common/image-viewer/types";

/* the viewer and its carousel stay out of the first load; they arrive once the page is idle */
const loadImageViewer = () =>
  import("@/common/image-viewer/components/ImageViewer").then((m) => m.ImageViewer);
const ImageViewer = dynamic(loadImageViewer, { ssr: false });

/* seam for the buttons: everything between them and this state is server rendered */
const ViewerContext = createContext<(index: number) => void>(() => {});

/* owns the open index so the grid it wraps never has to become a client component */
export const ViewerProvider = ({
  cards,
  children,
  closeLabel,
  previousLabel,
  nextLabel,
}: ViewerProviderProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  useIdlePreload(loadImageViewer);

  return (
    <ViewerContext value={setOpenIndex}>
      {children}
      {openIndex !== null && (
        <ImageViewer
          cards={cards}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
          closeLabel={closeLabel}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
        />
      )}
    </ViewerContext>
  );
};

/* sits with the provider because a handler cannot cross from the server: it comes from the context */
export const ViewerExpandButton = ({ index, label }: ViewerExpandButtonProps) => {
  const open = use(ViewerContext);

  return (
    <IconButton
      icon={<Expand className="size-5.25 text-white" />}
      label={label}
      onClick={() => open(index)}
      pulse
    />
  );
};
