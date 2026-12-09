import {
  IBM_Plex_Serif,
  Inter,
  Inter_Tight,
  Source_Code_Pro,
} from "next/font/google";

// The V2 fonts. pds-core.css also loads them, but through an @import that ends
// up mid-file once the bundler concatenates the CSS, where browsers ignore it,
// so nothing loaded and every font fell back to the system sans. Self-host
// them here and point the --pds-typography-ff-* tokens at them (see
// globals.css).
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-ibm-plex-serif",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-code-pro",
});

export const fontVariables = [
  inter.variable,
  interTight.variable,
  ibmPlexSerif.variable,
  sourceCodePro.variable,
].join(" ");
