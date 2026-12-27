"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { Media } from "@/common/media/components/Media";
import { MediaVideo } from "@/common/media-video/components/MediaVideo";
import { MosaicList } from "@/common/mosaic/components/MosaicList";
import { IconButton } from "@/common/call-to-action/components/IconButton";
import { useIdlePreload } from "@/utils/hooks/idle/useIdlePreload";
import type { ShowreelPlayerProps } from "@/features/showreel/types";

/* the viewer and its carousel stay out of the first load; they arrive once the page is idle */
const loadCarouselViewer = () =>
  import("@/common/carousel-viewer/components/CarouselViewer").then((m) => m.CarouselViewer);
const CarouselViewer = dynamic(loadCarouselViewer, { ssr: false });

/* the mosaic plus the viewer its discs open; a reel is heavy, so none mounts until asked */
export const ShowreelPlayer = ({ items, closeLabel, previousLabel, nextLabel }: ShowreelPlayerProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  useIdlePreload(loadCarouselViewer);

  return (
    <>
      {/* the mosaic card carries no clip, so the disc reaches back for it by index */}
      <MosaicList
        cards={items}
        pattern="centered"
        renderAction={(_card, index) => (
          <IconButton
            icon={<Play className="size-5.25 fill-white text-white" />}
            label={items[index]!.playLabel}
            onClick={() => setOpenIndex(index)}
            pulse
          />
        )}
      />

      {openIndex !== null && (
        <CarouselViewer
          slides={items}
          startIndex={openIndex}
          fit="tall"
          onClose={() => setOpenIndex(null)}
          closeLabel={closeLabel}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          renderSlide={(index, selected) => {
            const reel = items[index]!;

            return (
              /* 9:16 frame capped by the viewport; the viewer's track doubles this same 72svh */
              <div className="aspect-9/16 h-[72svh] max-w-[88vw] overflow-hidden rounded-media border border-line-gold shadow-card">
                {/* only the slide in view holds a player; the rest stay on their poster */}
                {selected ? (
                  <MediaVideo
                    src={reel.video}
                    poster={reel.image}
                    alt={reel.videoAlt}
                    sizes="min(calc(72svh*9/16), 88vw)"
                  />
                ) : (
                  <Media src={reel.image} alt={reel.title} shape="fill" sizes="min(calc(72svh*9/16), 88vw)" />
                )}
              </div>
            );
          }}
        />
      )}
    </>
  );
};
