"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { ErrorBoundary } from "./ErrorBoundary";
import { Suspense3DFallback } from "./SuspenseFallback";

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
    return <>{loadingComponent || <Suspense3DFallback />}</>;
  }
  
  return (
    <div className={`w-full h-full min-h-[400px] ${className}`}>
      <ErrorBoundary variant="3d" showRetry>
        <Canvas
          camera={{ position: [5, 3, 5], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          shadows
          style={{ background: "linear-gradient(to bottom right, #1a1a2e, #16213e)" }}
        >
          <Suspense fallback={<Suspense3DFallback />}>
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
