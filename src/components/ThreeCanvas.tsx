"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, ReactNode } from "react";

interface ThreeCanvasProps {
  children: ReactNode;
  className?: string;
}

/**
 * SSR-safe Three.js Canvas wrapper component
 * Provides default settings for 3D scene rendering
 */
export function ThreeCanvas({ children, className = "" }: ThreeCanvasProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
