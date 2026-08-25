"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function NavigationLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      const isInternal = destination.origin === window.location.origin;
      const changesPage = destination.pathname !== window.location.pathname;

      if (isInternal && changesPage) setLoading(true);
    };

    document.addEventListener("click", handleNavigation);
    window.addEventListener("pageshow", () => setLoading(false));
    return () => document.removeEventListener("click", handleNavigation);
  }, []);

  if (!loading) return null;

  return (
    <div className="route-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="route-loader__bar" />
      <div className="route-loader__backdrop">
        <div className="route-loader__mark">PD</div>
        <span>Loading project</span>
      </div>
    </div>
  );
}
