"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, LenisRef } from "lenis/react";
import type { LenisOptions } from "lenis";

/**
 * Handles smooth route navigation and anchor scroll offsets
 */
function RouteAndAnchorHandler() {
  const pathname = usePathname();
  const lenis = useLenis();

  // Expose lenis globally on window so hero buttons, page hooks & calculators can scroll smoothly
  useEffect(() => {
    if (lenis && typeof window !== "undefined") {
      (window as unknown as { lenis?: typeof lenis }).lenis = lenis;
    }
    return () => {
      if (typeof window !== "undefined") {
        delete (window as unknown as { lenis?: unknown }).lenis;
      }
    };
  }, [lenis]);

  // 1. Reset scroll to top on route change, preserving standard SPA behavior
  useEffect(() => {
    if (!lenis) return;

    // Check if an anchor hash exists on initial/current load
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash;
      try {
        const target = document.querySelector(hash);
        if (target) {
          // Wait for DOM layout to settle, then smoothly scroll to hash target with offset
          const timer = setTimeout(() => {
            lenis.scrollTo(target as HTMLElement, {
              offset: -88,
              duration: 1.2,
            });
          }, 100);
          return () => clearTimeout(timer);
        }
      } catch {
        // Fallback for invalid selector
      }
    }

    // Default: Reset to top immediately on new page navigation
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  // 2. Smooth scrolling for internal anchor links across Tulsi, Mukti, and Bracelet
  useEffect(() => {
    if (!lenis) return;

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Handle in-page hash anchors (e.g. #section, /#section on /, /mukti#section on /mukti, /bracelet#section on /bracelet)
      const isMuktiAnchor = pathname === "/mukti" && href.startsWith("/mukti#");
      const isBraceletAnchor = pathname === "/bracelet" && href.startsWith("/bracelet#");
      const isHomeAnchor = pathname === "/" && href.startsWith("/#");
      const isInPageHash = href.startsWith("#");

      if (isInPageHash || isHomeAnchor || isMuktiAnchor || isBraceletAnchor) {
        const hash = isMuktiAnchor
          ? href.slice("/mukti".length)
          : isBraceletAnchor
          ? href.slice("/bracelet".length)
          : isHomeAnchor
          ? href.slice(1)
          : href;
        if (hash === "#" || hash.length <= 1) return;

        try {
          const element = document.querySelector(hash);
          if (element) {
            e.preventDefault();
            lenis.scrollTo(element as HTMLElement, {
              offset: -88, // Offset for top announcement bar + navbar height
              duration: 1.2,
            });
            // Update browser URL hash cleanly without forcing browser jump
            if (typeof window !== "undefined" && window.history) {
              window.history.pushState(null, "", hash);
            }
          }
        } catch {
          // If selector is invalid, fallback to native behavior
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, [lenis, pathname]);

  // 3. Keep GSAP / ScrollTrigger in sync if loaded
  useEffect(() => {
    if (!lenis) return;
    const globalWindow = window as unknown as {
      ScrollTrigger?: { update: () => void; refresh: () => void };
    };

    if (globalWindow.ScrollTrigger) {
      const updateScrollTrigger = () => {
        globalWindow.ScrollTrigger?.update();
      };
      lenis.on("scroll", updateScrollTrigger);
      globalWindow.ScrollTrigger.refresh();
      return () => {
        lenis.off("scroll", updateScrollTrigger);
      };
    }
  }, [lenis]);

  return null;
}

/**
 * Root SmoothScrollProvider initializing Lenis once globally
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  // Sync ref with window.lenis on mount
  useEffect(() => {
    if (lenisRef.current?.lenis && typeof window !== "undefined") {
      (window as unknown as { lenis?: unknown }).lenis = lenisRef.current.lenis;
    }
  }, []);

  // Optimized configuration for luxury, cinematic fluid smooth scrolling
  const lenisOptions: LenisOptions = {
    lerp: 0.085, // Buttery smooth physical inertia damping on wheel scroll
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: true,
    autoResize: true,
    overscroll: true,
    orientation: "vertical",
    gestureOrientation: "vertical",
    infinite: false,
    anchors: false, // Handled precisely in RouteAndAnchorHandler with -88px navbar offset
    respectReducedMotion: true, // Respects prefers-reduced-motion accessibility
    prevent: (node: HTMLElement) => {
      // Preserve native scrolling inside modals, dropdowns, cart drawer, dialogs, etc.
      return (
        node.hasAttribute?.("data-lenis-prevent") ||
        Boolean(node.closest?.("[data-lenis-prevent]")) ||
        Boolean(node.closest?.('[role="dialog"]')) ||
        Boolean(node.closest?.('[data-radix-portal]'))
      );
    },
  };

  return (
    <ReactLenis root ref={lenisRef} options={lenisOptions}>
      <RouteAndAnchorHandler />
      {children}
    </ReactLenis>
  );
}
