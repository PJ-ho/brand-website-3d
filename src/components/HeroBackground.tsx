"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useDeviceDetection, getRecommendedPerformanceSettings } from "@/hooks/useDeviceDetection";

interface ParticleFieldProps {
  /** Maximum particle count (will be reduced on mobile/low-end devices) */
  count?: number;
  size?: number;
  color?: string;
  /** Auto-detect device and optimize (default: true) */
  autoOptimize?: boolean;
}

/**
 * 3D particle field component for Hero background
 * Creates animated floating particles for immersive visual effect
 * 
 * Automatically optimizes for mobile devices:
 * - Reduces particle count on mobile and low-end devices
 * - Maintains 30fps target on mobile
 */
export function ParticleField({
  count = 5000,
  size = 0.015,
  color = "#6366f1",
  autoOptimize = true,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Detect device capabilities
  const deviceCapabilities = useDeviceDetection();
  
  // Calculate optimal particle count based on device
  const optimalParticleCount = useMemo(() => {
    if (!autoOptimize) return count;
    
    const settings = getRecommendedPerformanceSettings(deviceCapabilities);
    // Use the recommended maxParticles, but don't exceed the provided count
    return Math.min(count, settings.maxParticles);
  }, [count, autoOptimize, deviceCapabilities]);

  // Generate random particle positions in a sphere
  const positions = useMemo(() => {
    const positions = new Float32Array(optimalParticleCount * 3);
    for (let i = 0; i < optimalParticleCount; i++) {
      const i3 = i * 3;
      // Random position in a sphere
      const radius = Math.random() * 3 + 1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [optimalParticleCount]);

  // Animate particles with slow rotation
  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x -= delta * 0.05;
      pointsRef.current.rotation.y -= delta * 0.075;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}
