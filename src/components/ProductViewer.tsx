"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { ErrorBoundary, FallbackProps } from "react-error-boundary";

/**
 * Loading spinner component
 */
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.75s" }} />
        </div>
      </div>
    </div>
  );
}

/**
 * Error fallback component
 */
function ErrorFallback({ error }: FallbackProps) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  
  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8">
      <svg className="w-16 h-16 text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <h3 className="text-xl font-bold mb-2">Failed to load 3D model</h3>
      <p className="text-gray-400 text-center">{errorMessage}</p>
    </div>
  );
}

/**
 * Scene content component with model and controls
 */
function SceneContent({ 
  modelUrl,
  autoRotate = true,
  enableZoom = true,
  enablePan = true,
}: {
  modelUrl?: string;
  autoRotate?: boolean;
  enableZoom?: boolean;
  enablePan?: boolean;
}) {
  // For demo purposes, render a default box if no model URL provided
  // In production, this would use useModelLoader to load the actual GLTF model
  
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#6366f1" />
      
      {/* Environment for reflections */}
      <Environment preset="studio" />
      
      {/* Contact shadows for grounding */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
      />
      
      {/* Model or default geometry */}
      {modelUrl ? (
        <mesh castShadow receiveShadow>
          {/* Placeholder for actual model loading */}
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>
      ) : (
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
      
      {/* Orbit controls for interaction */}
      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={1.5}
        enableZoom={enableZoom}
        enablePan={enablePan}
        minDistance={3}
        maxDistance={10}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}

/**
 * ProductViewer props
 */
export interface ProductViewerProps {
  /** URL to the GLTF/GLB model file */
  modelUrl?: string;
  /** Enable auto-rotation */
  autoRotate?: boolean;
  /** Enable zoom interaction */
  enableZoom?: boolean;
  /** Enable pan interaction */
  enablePan?: boolean;
  /** Custom class name */
  className?: string;
  /** Custom loading component */
  loadingComponent?: React.ReactNode;
  /** Custom error component */
  errorComponent?: React.ReactNode;
}

/**
 * 3D Product Viewer Component
 * 
 * Renders a 3D model with interactive controls (rotate, zoom, pan)
 * Includes loading state and error boundary
 * 
 * @example
 * ```tsx
 * <ProductViewer 
 *   modelUrl="/models/product.gltf"
 *   autoRotate
 *   enableZoom
 *   enablePan
 * />
 * ```
 */
export function ProductViewer({
  modelUrl,
  autoRotate = true,
  enableZoom = true,
  enablePan = true,
  className = "",
  loadingComponent,
  errorComponent,
}: ProductViewerProps) {
  const [mounted, setMounted] = useState(false);
  
  // Only render on client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return <>{loadingComponent || <LoadingSpinner />}</>;
  }
  
  return (
    <div className={`w-full h-full min-h-[400px] ${className}`}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Canvas
          camera={{ position: [5, 3, 5], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          shadows
          style={{ background: "linear-gradient(to bottom right, #1a1a2e, #16213e)" }}
        >
          <Suspense fallback={null}>
            <SceneContent
              modelUrl={modelUrl}
              autoRotate={autoRotate}
              enableZoom={enableZoom}
              enablePan={enablePan}
            />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
