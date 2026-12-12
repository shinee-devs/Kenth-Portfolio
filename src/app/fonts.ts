import localFont from "next/font/local";

/*
 * All fonts are self-hosted (SIL Open Font License), so nothing is fetched at build time.
 *  - Bricolage Grotesque: characterful display face for headings.
 *  - Instrument Serif Italic: used sparingly for accent words inside headings.
 *  - Geist: crisp, modern body text.
 *  - Geist Mono: small technical labels.
 */
export const displayFont = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-heading",
  weight: "200 800",
  display: "swap",
});

export const serifFont = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  variable: "--font-serif-face",
  weight: "400",
  style: "italic",
  display: "swap",
});

export const bodyFont = localFont({
  src: "./fonts/geist-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const monoFont = localFont({
  src: "./fonts/geist-mono-latin-wght-normal.woff2",
  variable: "--font-mono-face",
  weight: "100 900",
  display: "swap",
});
