import type { ReactNode } from "react";

/* Link button (renders <a>) */
export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "regular" | "compact";

export interface ButtonProps {
  href: string;
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  pulse?: boolean;
}

/* Action button (renders <button>); fixed submit style */
export interface ActionButtonProps {
  label: string;
  disabled?: boolean;
  pulse?: boolean;
}

/* Circular icon link (renders <a>); a card's trailing arrow affordance */
export interface ArrowLinkProps {
  href: string;
  label: string;
  pulse?: boolean;
}

/* Square icon button (renders <button>); closes a search field's trailing edge */
export interface SearchButtonProps {
  label: string;
  onClick: () => void;
}

/* Circular icon button (renders <button>); the caller picks the glyph it wraps */
export interface IconButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  pulse?: boolean;
}
