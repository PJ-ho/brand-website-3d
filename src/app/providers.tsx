"use client";

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Layout from "@/components/Layout";
import { useSmoothScroll, useScrollToTopOnRouteChange } from "@/hooks/useSmoothScroll";
import { useEffect, useState } from "react";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Client-side providers wrapper
 * Handles theme, smooth scroll, and page transitions
 */
export function Providers({ children }: ProvidersProps) {
  const pathname = usePathname();
  const [isFirstMount, setIsFirstMount] = useState(true);

  // Initialize smooth scroll for anchor links
  useSmoothScroll();

  // Scroll to top on route change
  useScrollToTopOnRouteChange();

  // Skip animation on first mount to prevent initial animation
  useEffect(() => {
    setIsFirstMount(false);
  }, []);

  return (
    <ThemeProvider>
      <Layout>
        <AnimatePresence
          mode="wait"
          initial={!isFirstMount}
          onExitComplete={() => {
            // Scroll to top after exit animation completes
            if (typeof window !== "undefined") {
              window.scrollTo(0, 0);
            }
          }}
        >
          <div key={pathname}>{children}</div>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
}
