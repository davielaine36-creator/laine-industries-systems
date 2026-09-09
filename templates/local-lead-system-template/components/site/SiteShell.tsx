import type { ReactNode } from "react";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { PreviewRibbon } from "./PreviewRibbon";
import { StickyCallBar } from "./StickyCallBar";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PreviewRibbon />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <StickyCallBar />
    </div>
  );
}
