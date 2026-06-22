import type { Metadata } from "next";
import "./globals.css";
import { business } from "@/config/business";
import { LaineSystemMark } from "@/components/LaineSystemMark";

export const metadata: Metadata = {
  title: `${business.name} — ${business.tagline}`,
  description: business.about,
  icons: {
    icon: [{ url: "/brand/laine-favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/laine-app-icon.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Inject per-client brand colors as CSS variables so Tailwind's `brand-*`
  // utilities pick them up without a rebuild.
  const brandVars = `:root{--brand:${business.colors.brand};--brand-dark:${business.colors.brandDark};--brand-light:${business.colors.brandLight};}`;

  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandVars }} />
      </head>
      <body>
        {children}
        <LaineSystemMark />
      </body>
    </html>
  );
}
