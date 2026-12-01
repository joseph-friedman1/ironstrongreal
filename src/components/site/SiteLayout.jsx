import { Outlet } from "@tanstack/react-router";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ScrollProgress from "./ScrollProgress";

export default function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-brand-navy">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}