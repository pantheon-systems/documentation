import type { ReactNode } from "react";

// The PDS illustration palette. These tokens switch with the theme.
export const colors = {
  foreground: "var(--pds-color-foreground-default)",
  line: "var(--pds-color-illustration-line)",
  shade: "var(--pds-color-illustration-shade)",
  surface: "var(--pds-color-illustration-surface)",
  brand: "var(--pds-color-brand-default)",
  // Text on the brand yellow; stays dark in both themes.
  onBrand: "var(--pds-color-button-brand-foreground)",
  // Halfway between shade and surface, for large background areas.
  tint: "color-mix(in oklch, var(--pds-color-illustration-shade), var(--pds-color-illustration-surface))",
};

// The PDS illustration line style.
export const line = {
  strokeWidth: 1,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export interface DiagramData {
  // Rendered width when it differs from the drawing's own width.
  displayWidth?: number;
  height: number;
  render: () => ReactNode;
  // Adds a step of space above and below.
  spacious?: boolean;
  width: number;
}
