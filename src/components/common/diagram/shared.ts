import type { ReactNode } from "react";

// The PDS illustration palette. These tokens switch with the theme.
export const colors = {
  foreground: "var(--pds-color-foreground-default)",
  line: "var(--pds-color-illustration-line)",
  shade: "var(--pds-color-illustration-shade)",
  surface: "var(--pds-color-illustration-surface)",
  brand: "var(--pds-color-brand-default)",
};

// The PDS illustration line style.
export const line = {
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export interface DiagramData {
  height: number;
  render: () => ReactNode;
  width: number;
}
