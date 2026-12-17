import { useEffect, useId, useRef } from "react";
import {
  ArrowDownWideNarrow,
  BanknoteArrowDown,
  BanknoteArrowUp,
  ChevronDown,
  MessageSquareText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";
import { Text } from "@/common/text/components/Text";
import { useEnterExit } from "@/utils/hooks/transition/useEnterExit";
import type { ShopSort, SortDropdownProps } from "@/features/shop/catalog/types";

/* transition duration — drives the panel, the chevron and the unmount delay */
const ANIMATION_MS = 400;

/* sort key → icon component */
const ICONS: Record<ShopSort, LucideIcon> = {
  topRated: ArrowDownWideNarrow,
  mostReviewed: MessageSquareText,
  priceAsc: BanknoteArrowUp,
  priceDesc: BanknoteArrowDown,
};

/* results sort: a dropdown of our own, so the panel's size and layer are ours to set */
export const SortDropdown = ({ label, value, options, onChange }: SortDropdownProps) => {
  const {
    isOpen,
    isVisible,
    open: handleOpenOptions,
    close: handleCloseOptions,
  } = useEnterExit(ANIMATION_MS);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /* set when an arrow key opened the panel, so focus lands on the chosen row once it is open */
  const focusChosen = useRef(false);
  const id = useId();
  const current = options.find((option) => option.value === value)!;
  /* the trigger wears the chosen sort's icon, as its row does */
  const CurrentIcon = ICONS[value];

  /* a document listener, not a scrim: a dropdown must not swallow the next click on the page */
  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) handleCloseOptions();
    };
    /* escape closes and hands focus back to the trigger */
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      handleCloseOptions();
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, handleCloseOptions]);

  /* an arrow-key open hands focus to the chosen row, as a native select does */
  useEffect(() => {
    if (!isOpen || !focusChosen.current) return;
    focusChosen.current = false;
    panel.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
  }, [isOpen]);

  return (
    <div className="grid grid-flow-col items-center justify-start gap-3">
      <span id={`${id}-label`}>
        <Text as="span" size="subhead" tone="default" weight="semibold" text={label} />
      </span>

      {/* the trigger's own box, so the panel's min-width is the trigger and not the whole row */}
      <div
        ref={root}
        /* a real relatedTarget means focus moved on; a null one is a click, which the pointer listener handles */
        onBlur={(event) =>
          event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && handleCloseOptions()
        }
        className="relative"
      >
        <button
          ref={trigger}
          id={`${id}-trigger`}
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          /* the trigger names itself too, so the value it carries reaches the name */
          aria-labelledby={`${id}-label ${id}-trigger`}
          onClick={isOpen ? handleCloseOptions : handleOpenOptions}
          /* down or up opens the panel, or steps into it when it is already open */
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            if (isOpen) {
              panel.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
            } else {
              focusChosen.current = true;
              handleOpenOptions();
            }
          }}
          /* a floor, not a height: 58px, but a wrapped label still needs the room */
          className="grid min-h-14.5 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-badge border border-line bg-surface-panel py-2 pr-4 pl-5 text-left shadow-raise focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
        >
          <CurrentIcon className="size-5 text-foreground" aria-hidden />
          <Text as="span" size="body" text={current.label} />
          {/* the trigger says it is open, the way the faq chevron and the menu glyph do */}
          <ChevronDown
            style={{ transitionDuration: `${ANIMATION_MS}ms` }}
            className={clsx("size-5 text-foreground transition-transform", isOpen && "rotate-180")}
            aria-hidden
          />
        </button>

        {isVisible && (
          <div
            ref={panel}
            id={`${id}-panel`}
            /* arrows walk the rows and wrap at the ends, home and end jump; tab still moves on */
            onKeyDown={(event) => {
              const rows = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button")];
              const index = rows.indexOf(document.activeElement as HTMLButtonElement);
              const targets: Record<string, number> = {
                ArrowDown: (index + 1) % rows.length,
                ArrowUp: (index - 1 + rows.length) % rows.length,
                Home: 0,
                End: rows.length - 1,
              };
              const next = rows[targets[event.key] ?? -1];
              if (!next) return;
              event.preventDefault();
              next.focus();
            }}
            style={{ transitionDuration: `${ANIMATION_MS}ms` }}
            className={clsx(
              "absolute top-full right-0 z-dropdown mt-2 grid w-max min-w-full gap-1 rounded-badge border border-line bg-surface-panel p-2 shadow-float shadow-shade/40 transition-all ease-in-out",
              /* no clicks on the way out: it is still mounted while it fades */
              isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
            )}
          >
            {options.map((option) => {
              const Icon = ICONS[option.value];
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={option.value === value}
                  onClick={() => {
                    onChange(option.value);
                    handleCloseOptions();
                    /* the row unmounts: without this the focus falls back to the top of the page */
                    trigger.current?.focus();
                  }}
                  /* the row the pointer or the keyboard is on lifts to primary, as the menu's links do */
                  className="grid grid-flow-col items-center justify-start gap-3 rounded-control px-3 py-2.5 text-left transition-colors hover:bg-primary focus-visible:bg-primary"
                >
                  <Icon className="size-5 text-foreground" aria-hidden />
                  {/* weight carries the choice: a muted tone would sink into the primary row */}
                  <Text
                    as="span"
                    size="body"
                    tone="default"
                    weight={option.value === value ? "semibold" : "medium"}
                    text={option.label}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
