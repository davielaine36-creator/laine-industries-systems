import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { business } from "@/config/business";
import { LocalBusinessJsonLd } from "@/components/site/LocalBusinessJsonLd";
import { LaineSystemMark } from "@/components/LaineSystemMark";

const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: business.seoTitle,
  description: business.seoDescription,
  robots: { index: false, follow: false },
  icons: {
    icon: [{ url: "/brand/laine-favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/laine-app-icon.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const brandVars = `:root{--brand:${business.colors.brand};--brand-dark:${business.colors.brandDark};--brand-light:${business.colors.brandLight};}`;

  return (
    <html lang="en" className={sans.variable}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandVars }} />
        <LocalBusinessJsonLd />
      </head>
      <body className="font-sans">
        {children}
        <LaineSystemMark />
      </body>
    </html>
  );
}
