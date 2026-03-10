"use client";

import { useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";

/**
 * Custom hook for smooth scrolling to anchor links
 * Handles hash-based navigation with smooth scroll animation
 */
export function useSmoothScroll() {
  const pathname = usePathname();

  /**
   * Scroll to element with given ID
   */
  const scrollToElement = useCallback((elementId: string, offset: number = 80) => {
    if (typeof window === "undefined") return;

    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, []);

  /**
   * Handle hash in URL on mount and pathname change
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash.slice(1); // Remove the # symbol
    if (hash) {
      // Small delay to ensure DOM is ready
      const timeoutId = setTimeout(() => {
        scrollToElement(hash);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [pathname, scrollToElement]);

  /**
   * Handle click events on anchor links
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');

      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href !== "#") {
          event.preventDefault();
          const elementId = href.slice(1); // Remove the # symbol
          scrollToElement(elementId);

          // Update URL without triggering scroll
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [scrollToElement]);

  return {
    scrollToElement,
    scrollToTop: () => {
      if (typeof window !== "undefined") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    },
  };
}

/**
 * Scroll to top on route change
 */
export function useScrollToTopOnRouteChange() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Only scroll to top if there's no hash in the URL
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
}
