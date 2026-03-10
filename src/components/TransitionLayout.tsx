"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Layout from "./Layout";

interface TransitionLayoutProps {
  children: React.ReactNode;
}

/**
 * TransitionLayout component
 * Wraps the app with AnimatePresence for page transitions
 * Handles exit animations before navigating to new page
 */
export default function TransitionLayout({ children }: TransitionLayoutProps) {
  const pathname = usePathname();
  const [isFirstMount, setIsFirstMount] = useState(true);

  // Skip animation on first mount to prevent initial animation
  useEffect(() => {
    setIsFirstMount(false);
  }, []);

  return (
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
  );
}
