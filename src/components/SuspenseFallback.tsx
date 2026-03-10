"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Loading, LoadingProps } from "./Loading";

/**
 * Suspense fallback props
 */
export interface SuspenseFallbackProps extends Partial<LoadingProps> {
  /** Custom fallback content */
  children?: ReactNode;
  /** Show gradient background */
  showGradient?: boolean;
  /** Custom background color */
  backgroundColor?: string;
}

/**
 * Suspense Fallback Component
 * 
 * Default fallback for React Suspense boundaries
 * 
 * @example
 * ```tsx
 * <Suspense fallback={<SuspenseFallback />}>
 *   <AsyncComponent />
 * </Suspense>
 * ```
 */
export function SuspenseFallback({
  children,
  size = "lg",
  showText = true,
  text = "Loading...",
  showGradient = true,
  backgroundColor,
  fullContainer = true,
  ...loadingProps
}: SuspenseFallbackProps) {
  const bgStyle = backgroundColor
    ? { backgroundColor }
    : showGradient
    ? { background: "linear-gradient(to bottom right, #1a1a2e, #16213e)" }
    : {};

  if (children) {
    return (
      <motion.div
        className="flex items-center justify-center w-full h-full min-h-[200px]"
        style={bgStyle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex items-center justify-center w-full h-full min-h-[200px]"
      style={bgStyle}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Loading
        size={size}
        showText={showText}
        text={text}
        fullContainer={fullContainer}
        variant={showGradient ? "white" : "primary"}
        {...loadingProps}
      />
    </motion.div>
  );
}

/**
 * 3D Suspense Fallback Component
 * 
 * Specialized fallback for 3D canvas suspense boundaries
 */
export function Suspense3DFallback() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[400px] bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Outer spinner */}
        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        
        {/* Inner spinner (reverse rotation) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin"
            style={{
              animationDirection: "reverse",
              animationDuration: "0.75s",
            }}
          />
        </div>
      </motion.div>

      <motion.p
        className="mt-4 text-gray-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
      >
        Loading 3D content...
      </motion.p>
    </div>
  );
}

/**
 * Page Suspense Fallback Component
 * 
 * Fallback for page-level suspense boundaries
 */
export function PageSuspenseFallback() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-black">
      <Loading size="xl" showText text="Loading page..." />
    </div>
  );
}

/**
 * Component Suspense Fallback Component
 * 
 * Fallback for component-level suspense boundaries
 */
export function ComponentSuspenseFallback({ 
  text = "Loading component..." 
}: { 
  text?: string 
}) {
  return (
    <div className="flex items-center justify-center w-full h-32 bg-gray-50 dark:bg-gray-900 rounded-lg">
      <Loading size="md" showText text={text} />
    </div>
  );
}
