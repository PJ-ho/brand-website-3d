"use client";

import { motion } from "framer-motion";

/**
 * Loading spinner sizes
 */
export type LoadingSize = "sm" | "md" | "lg" | "xl";

/**
 * Loading component props
 */
export interface LoadingProps {
  /** Size of the spinner */
  size?: LoadingSize;
  /** Custom class name */
  className?: string;
  /** Show loading text */
  showText?: boolean;
  /** Custom loading text */
  text?: string;
  /** Full screen loading */
  fullScreen?: boolean;
  /** Full width and height of container */
  fullContainer?: boolean;
  /** Color variant */
  variant?: "primary" | "secondary" | "white";
}

/**
 * Size configurations for spinner
 */
const sizeConfig: Record<LoadingSize, { outer: string; inner: string }> = {
  sm: { outer: "w-8 h-8 border-2", inner: "w-4 h-4 border-2" },
  md: { outer: "w-12 h-12 border-3", inner: "w-6 h-6 border-2" },
  lg: { outer: "w-16 h-16 border-4", inner: "w-8 h-8 border-3" },
  xl: { outer: "w-24 h-24 border-4", inner: "w-12 h-12 border-4" },
};

/**
 * Color configurations for spinner
 */
const colorConfig: Record<string, { primary: string; secondary: string }> = {
  primary: { primary: "border-t-primary", secondary: "border-t-secondary" },
  secondary: { primary: "border-t-secondary", secondary: "border-t-accent" },
  white: { primary: "border-t-white", secondary: "border-t-gray-300" },
};

/**
 * Loading Component
 * 
 * Displays an animated loading spinner with optional text.
 * Supports multiple sizes and color variants.
 * 
 * @example
 * ```tsx
 * // Basic usage
 * <Loading />
 * 
 * // With custom size and text
 * <Loading size="lg" showText text="Loading products..." />
 * 
 * // Full screen loading
 * <Loading fullScreen />
 * 
 * // Full container loading
 * <Loading fullContainer />
 * ```
 */
export function Loading({
  size = "md",
  className = "",
  showText = false,
  text = "Loading...",
  fullScreen = false,
  fullContainer = false,
  variant = "primary",
}: LoadingProps) {
  const sizes = sizeConfig[size];
  const colors = colorConfig[variant];

  const containerClasses = `
    flex flex-col items-center justify-center gap-4
    ${fullScreen ? "fixed inset-0 z-50 bg-white dark:bg-black" : ""}
    ${fullContainer ? "w-full h-full min-h-[200px]" : ""}
    ${className}
  `.trim();

  return (
    <div className={containerClasses}>
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Outer spinner */}
        <div
          className={`
            ${sizes.outer}
            border-gray-200 dark:border-gray-700
            ${colors.primary}
            rounded-full
            animate-spin
          `}
        />
        
        {/* Inner spinner (reverse rotation) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`
              ${sizes.inner}
              border-gray-200 dark:border-gray-700
              ${colors.secondary}
              rounded-full
              animate-spin
            `}
            style={{
              animationDirection: "reverse",
              animationDuration: "0.75s",
            }}
          />
        </div>
      </motion.div>

      {/* Loading text */}
      {showText && (
        <motion.p
          className="text-sm text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}

/**
 * Loading Spinner Only Component
 * 
 * Simple spinner without container, for inline use
 */
export function LoadingSpinner({ 
  size = "md",
  variant = "primary",
  className = "",
}: {
  size?: LoadingSize;
  variant?: "primary" | "secondary" | "white";
  className?: string;
}) {
  const sizes = sizeConfig[size];
  const colors = colorConfig[variant];

  return (
    <div className={`relative ${className}`}>
      <div
        className={`
          ${sizes.outer}
          border-gray-200 dark:border-gray-700
          ${colors.primary}
          rounded-full
          animate-spin
        `}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`
            ${sizes.inner}
            border-gray-200 dark:border-gray-700
            ${colors.secondary}
            rounded-full
            animate-spin
          `}
          style={{
            animationDirection: "reverse",
            animationDuration: "0.75s",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Loading Dots Component
 * 
 * Animated dots loading indicator
 */
export function LoadingDots({
  size = "md",
  variant = "primary",
  className = "",
}: {
  size?: LoadingSize;
  variant?: "primary" | "secondary" | "white";
  className?: string;
}) {
  const dotSizes: Record<LoadingSize, string> = {
    sm: "w-1.5 h-1.5",
    md: "w-2 h-2",
    lg: "w-3 h-3",
    xl: "w-4 h-4",
  };

  const dotColors: Record<string, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    white: "bg-white",
  };

  return (
    <div className={`flex gap-1.5 ${className}`}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`${dotSizes[size]} ${dotColors[variant]} rounded-full`}
          animate={{
            y: [0, -8, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/**
 * Loading Bar Component
 * 
 * Linear progress bar loading indicator
 */
export function LoadingBar({
  variant = "primary",
  className = "",
}: {
  variant?: "primary" | "secondary" | "white";
  className?: string;
}) {
  const barColors: Record<string, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    white: "bg-white",
  };

  return (
    <div className={`w-full h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden ${className}`}>
      <motion.div
        className={`h-full ${barColors[variant]} rounded-full`}
        initial={{ x: "-100%", width: "30%" }}
        animate={{ x: "400%" }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
