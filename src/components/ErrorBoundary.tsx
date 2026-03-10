"use client";

import { Component, ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Error fallback props
 */
export interface ErrorFallbackProps {
  /** Error object */
  error: Error;
  /** Reset error boundary function */
  resetErrorBoundary: () => void;
  /** Custom error message */
  customMessage?: string;
  /** Show retry button */
  showRetry?: boolean;
  /** Custom retry button text */
  retryText?: string;
}

/**
 * Error fallback component
 * 
 * Displays user-friendly error message with optional retry button
 */
export function ErrorFallback({
  error,
  resetErrorBoundary,
  customMessage,
  showRetry = true,
  retryText = "Try Again",
}: ErrorFallbackProps) {
  const errorMessage = customMessage || error.message || "An unexpected error occurred";

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full h-full min-h-[200px] p-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Error icon */}
      <motion.div
        className="w-16 h-16 mb-4 text-red-500"
        initial={{ rotate: 0 }}
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </motion.div>

      {/* Error title */}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Something went wrong
      </h3>

      {/* Error message */}
      <p className="text-gray-600 dark:text-gray-400 text-center mb-6 max-w-md">
        {errorMessage}
      </p>

      {/* Retry button */}
      {showRetry && (
        <motion.button
          onClick={resetErrorBoundary}
          className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {retryText}
        </motion.button>
      )}
    </motion.div>
  );
}

/**
 * 3D Error fallback component
 * 
 * Specialized error fallback for 3D canvas errors
 */
export function Error3DFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[400px] bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8">
      <motion.div
        className="w-20 h-20 mb-4 text-red-400"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </motion.div>

      <h3 className="text-2xl font-bold mb-2">3D Rendering Error</h3>
      <p className="text-gray-400 text-center mb-6 max-w-md">
        {error.message || "Failed to load 3D content. Your browser may not support WebGL."}
      </p>

      <motion.button
        onClick={resetErrorBoundary}
        className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Reload 3D View
      </motion.button>
    </div>
  );
}

/**
 * Error boundary wrapper props
 */
export interface ErrorBoundaryWrapperProps {
  /** Children to wrap */
  children: ReactNode;
  /** Custom fallback component */
  fallback?: ReactNode;
  /** Custom error message */
  customMessage?: string;
  /** Show retry button */
  showRetry?: boolean;
  /** Custom retry button text */
  retryText?: string;
  /** Custom retry handler */
  onRetry?: () => void;
  /** Error handler callback */
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  /** Fallback variant */
  variant?: "default" | "3d";
}

/**
 * Error info type (React doesn't export this)
 */
interface ErrorInfo {
  componentStack: string;
}

/**
 * Custom Error Boundary Component
 * 
 * Wraps children in error boundary with custom fallback
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryWrapperProps,
  { hasError: boolean; error: Error | null }
> {
  constructor(props: ErrorBoundaryWrapperProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to error reporting service
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    
    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    
    // Call custom retry handler if provided
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  render() {
    if (this.state.hasError && this.state.error) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Use 3D fallback for 3D variant
      if (this.props.variant === "3d") {
        return (
          <Error3DFallback
            error={this.state.error}
            resetErrorBoundary={this.handleRetry}
          />
        );
      }

      // Use default fallback
      return (
        <ErrorFallback
          error={this.state.error}
          resetErrorBoundary={this.handleRetry}
          customMessage={this.props.customMessage}
          showRetry={this.props.showRetry}
          retryText={this.props.retryText}
        />
      );
    }

    return this.props.children;
  }
}
