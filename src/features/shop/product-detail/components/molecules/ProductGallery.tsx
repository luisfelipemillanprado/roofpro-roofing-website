"use client";

import { useState } from "react";
import clsx from "clsx";
import { Media } from "@/common/media/components/Media";
import { ViewerProvider, ViewerExpandButton } from "@/common/image-viewer/components/ViewerProvider";
import type { ProductGalleryProps } from "@/features/shop/product-detail/types";

/* main shot with an expand control over a thumb strip that swaps it */
export const ProductGallery = ({
  images,
  title,
  description,
  expandLabel,
  closeLabel,
  previousLabel,
  nextLabel,
}: ProductGalleryProps) => {
  const [active, setActive] = useState(0);
  /* shots mounted so far: the first, then each one a thumb is hovered, focused or chosen for */
  const [wanted, setWanted] = useState<ReadonlySet<number>>(() => new Set([0]));
  const want = (index: number) =>
    setWanted((previous) => (previous.has(index) ? previous : new Set(previous).add(index)));
  /* every shot carries the same caption: the viewer only swaps the image */
  const viewerCards = images.map(({ src }) => ({ image: src, title, description }));

  return (
    /* the provider owns the open index, so opening the viewer leaves the strip untouched */
    <ViewerProvider
      cards={viewerCards}
      closeLabel={closeLabel}
      previousLabel={previousLabel}
      nextLabel={nextLabel}
    >
      {/* from lg it starts level with the brand and stays in view; a flex column, so the photo can give up height */}
      <div className="grid gap-4 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:flex lg:max-h-full lg:flex-col">
        {/* frame owns the form as in about: square, 4:3 on tablet, square again from lg, shorter where the copy is */}
        <div className="group relative isolate aspect-square overflow-hidden rounded-media border border-line shadow-float sm:aspect-4/3 lg:aspect-square lg:min-h-0">
          {/* wanted shots stay stacked, so a thumb swaps to one already loaded; the marked one on top */}
          {images.map(
            ({ src }, index) =>
              wanted.has(index) && (
                <div
                  key={src}
                  aria-hidden={index !== active}
                  className={clsx("absolute inset-0", index !== active && "z-behind opacity-0")}
                >
                  {/* two columns from lg, where the column tops out near 640px */}
                  <Media
                    src={src}
                    alt={title}
                    shape="fill"
                    sizes="(max-width: 63.9375rem) 100vw, min(45vw, 40rem)"
                  />
                </div>
              ),
          )}
          <div className="absolute top-4 right-4">
            <ViewerExpandButton index={active} label={expandLabel} />
          </div>
        </div>

        {/* five columns for the five shots every product carries; a tighter gap where thumbs run small */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3 lg:shrink-0 lg:gap-2 xl:gap-3">
          {images.map(({ src, label }, index) => (
            <button
              key={src}
              type="button"
              aria-pressed={index === active}
              /* intent fetches the full shot ahead of the click */
              onPointerEnter={() => want(index)}
              onFocus={() => want(index)}
              onClick={() => {
                want(index);
                setActive(index);
              }}
              aria-label={label}
              className={`overflow-hidden rounded-media border-2 shadow-raise transition-colors ${
                index === active ? "border-primary" : "border-line hover:border-primary"
              }`}
            >
              {/* the shot's own name, so a thumb that fails to load says which of the five it was */}
              <Media
                src={src}
                alt={label}
                shape="thumb"
                sizes="(max-width: 63.9375rem) 18vw, min(9vw, 8rem)"
              />
            </button>
          ))}
        </div>
      </div>
    </ViewerProvider>
  );
};
