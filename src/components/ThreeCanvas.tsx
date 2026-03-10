"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, ReactNode } from "react";

interface ThreeCanvasProps {
  children: ReactNode;
  className?: string;
  /** Pixel ratio range [min, max] or single value */
  dpr?: number | [number, number];
  /** WebGL renderer settings */
  gl?: object;
}

/**
 * SSR-safe Three.js Canvas wrapper component
 * Provides default settings for 3D scene rendering
 * 
 * Supports device-optimized settings for mobile performance:
 * - Adjustable pixel ratio for performance
 * - Configurable antialiasing
 * - Transparent background by default
 */
export function ThreeCanvas({ 
  children, 
  className = "",
  dpr = [1, 2],
  gl = { antialias: true, alpha: true }
}: ThreeCanvasProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={dpr}
        gl={gl}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
