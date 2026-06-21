import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";

// Wraps every public page with the nav + footer.
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
