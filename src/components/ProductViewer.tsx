"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { ErrorBoundary } from "./ErrorBoundary";
import { Suspense3DFallback } from "./SuspenseFallback";
import { useDeviceDetection, getRecommendedPerformanceSettings } from "@/hooks/useDeviceDetection";

/**
 * Scene content component with model and controls
 */
function SceneContent({ 
  modelUrl,
  autoRotate = true,
  enableZoom = true,
  enablePan = true,
  enableShadows = true,
  geometryDetail = "high",
}: {
  modelUrl?: string;
  autoRotate?: boolean;
  enableZoom?: boolean;
  enablePan?: boolean;
  enableShadows?: boolean;
  geometryDetail?: "low" | "medium" | "high";
}) {
  // Geometry detail levels affect polygon count
  const boxSegments = useMemo(() => {
    switch (geometryDetail) {
      case "low":
        return 1; // Minimal polygons
      case "medium":
        return 2; // Reduced polygons
      case "high":
      default:
        return 4; // Full detail
    }
  }, [geometryDetail]);
  
  // For demo purposes, render a default box if no model URL provided
  // In production, this would use useModelLoader to load the actual GLTF model
  
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1} 
        castShadow={enableShadows}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#6366f1" />
      
      {/* Environment for reflections */}
      <Environment preset="studio" />
      
      {/* Contact shadows for grounding - only on non-mobile for performance */}
      {enableShadows && (
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4}
        />
      )}
      
      {/* Model or default geometry */}
      {modelUrl ? (
        <mesh castShadow={enableShadows} receiveShadow={enableShadows}>
          {/* Placeholder for actual model loading */}
          <boxGeometry args={[2, 2, 2, boxSegments, boxSegments, boxSegments]} />
          <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
        </mesh>
      ) : (
        <mesh castShadow={enableShadows} receiveShadow={enableShadows}>
          <boxGeometry args={[2, 2, 2, boxSegments, boxSegments, boxSegments]} />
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
  /** Enable shadows (auto-detected on mobile if not specified) */
  enableShadows?: boolean;
  /** Geometry detail level (auto-detected on mobile if not specified) */
  geometryDetail?: "low" | "medium" | "high";
  /** Custom class name */
  className?: string;
  /** Custom loading component */
  loadingComponent?: React.ReactNode;
  /** Custom error component */
  errorComponent?: React.ReactNode;
  /** Auto-detect device and optimize (default: true) */
  autoOptimize?: boolean;
}

/**
 * 3D Product Viewer Component
 * 
 * Renders a 3D model with interactive controls (rotate, zoom, pan)
 * Includes loading state and error boundary
 * 
 * Automatically optimizes for mobile devices:
 * - Reduces pixel ratio on mobile
 * - Disables shadows on mobile and low-end devices
 * - Reduces geometry detail on mobile
 * - Maintains 30fps target on mobile
 * 
 * @example
 * ```tsx
 * <ProductViewer 
 *   modelUrl="/models/product.gltf"
 *   autoRotate
 *   enableZoom
 *   enablePan
 *   autoOptimize // default: true
 * />
 * ```
 */
export function ProductViewer({
  modelUrl,
  autoRotate = true,
  enableZoom = true,
  enablePan = true,
  enableShadows,
  geometryDetail,
  className = "",
  loadingComponent,
  errorComponent,
  autoOptimize = true,
}: ProductViewerProps) {
  const [mounted, setMounted] = useState(false);
  
  // Detect device capabilities
  const deviceCapabilities = useDeviceDetection();
  
  // Get recommended performance settings
  const performanceSettings = useMemo(() => {
    if (!autoOptimize) {
      return {
        pixelRatio: [1, 2] as [number, number],
        enableShadows: enableShadows !== false,
        enableAntialias: true,
        geometryDetail: geometryDetail || "high",
      };
    }
    
    const recommended = getRecommendedPerformanceSettings(deviceCapabilities);
    return {
      pixelRatio: [1, recommended.pixelRatio] as [number, number],
      enableShadows: enableShadows !== undefined ? enableShadows : recommended.enableShadows,
      enableAntialias: recommended.enableAntialias,
      geometryDetail: geometryDetail || recommended.geometryDetail,
    };
  }, [autoOptimize, deviceCapabilities, enableShadows, geometryDetail]);
  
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
          dpr={performanceSettings.pixelRatio}
          gl={{ 
            antialias: performanceSettings.enableAntialias, 
            alpha: true 
          }}
          shadows={performanceSettings.enableShadows}
          style={{ background: "linear-gradient(to bottom right, #1a1a2e, #16213e)" }}
        >
          <Suspense fallback={<Suspense3DFallback />}>
            <SceneContent
              modelUrl={modelUrl}
              autoRotate={autoRotate}
              enableZoom={enableZoom}
              enablePan={enablePan}
              enableShadows={performanceSettings.enableShadows}
              geometryDetail={performanceSettings.geometryDetail}
            />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
