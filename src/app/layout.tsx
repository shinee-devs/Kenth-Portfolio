import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientBackground } from "@/components/animations/AmbientBackground";
import { PointerGlow } from "@/components/animations/PointerGlow";
import { SectionRail } from "@/components/layout/SectionRail";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { buildPaletteItems, railSections } from "@/lib/palette-items";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { navItems, profile, siteConfig } from "@/data";
import { bodyFont, displayFont, monoFont, serifFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: siteConfig.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0e0b1d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${serifFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        {/* Without JavaScript, scroll reveals would stay hidden: show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <AmbientBackground />
          <ScrollProgress />
          <PointerGlow />
          <CommandPalette items={buildPaletteItems()} />
          <SectionRail sections={railSections} />
          <Navbar
            items={navItems}
            initials={profile.initials}
            name={profile.name}
          />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer
            name={profile.name}
            initials={profile.initials}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
