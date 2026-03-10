"use client";

import { useRef, useEffect, useState, useCallback, createContext, useContext } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { ReactNode } from "react";
import { useDeviceDetection, getRecommendedPerformanceSettings } from "@/hooks/useDeviceDetection";

/**
 * Quality levels for adaptive rendering
 */
export type QualityLevel = "low" | "medium" | "high";

/**
 * Quality settings for each level
 */
export interface QualitySettings {
  /** Pixel ratio multiplier */
  dpr: number;
  /** Shadow map resolution */
  shadowMapSize: number;
  /** Enable antialiasing */
  antialias: boolean;
  /** Maximum number of lights */
  maxLights: number;
  /** Enable post-processing */
  postProcessing: boolean;
}

/**
 * Default quality settings for each level
 */
export const QUALITY_PRESETS: Record<QualityLevel, QualitySettings> = {
  low: {
    dpr: 1,
    shadowMapSize: 512,
    antialias: false,
    maxLights: 2,
    postProcessing: false,
  },
  medium: {
    dpr: 1.5,
    shadowMapSize: 1024,
    antialias: true,
    maxLights: 4,
    postProcessing: false,
  },
  high: {
    dpr: 2,
    shadowMapSize: 2048,
    antialias: true,
    maxLights: 8,
    postProcessing: true,
  },
};

/**
 * Performance monitor context
 */
export interface PerformanceContextValue {
  /** Current quality level */
  quality: QualityLevel;
  /** Current FPS */
  fps: number;
  /** Quality settings for current level */
  settings: QualitySettings;
  /** Manually set quality level */
  setQuality: (level: QualityLevel) => void;
  /** Enable/disable adaptive quality */
  setAdaptive: (enabled: boolean) => void;
  /** Whether adaptive quality is enabled */
  isAdaptive: boolean;
}

const PerformanceContext = createContext<PerformanceContextValue | null>(null);

/**
 * Hook to access performance monitor context
 */
export function usePerformance(): PerformanceContextValue {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error("usePerformance must be used within a PerformanceMonitor");
  }
  return context;
}

/**
 * Props for PerformanceMonitor component
 */
export interface PerformanceMonitorProps {
  /** Child components */
  children: ReactNode;
  /** Target FPS for adaptive quality (default: 60) */
  targetFps?: number;
  /** Initial quality level (default: "medium") */
  initialQuality?: QualityLevel;
  /** Enable adaptive quality (default: true) */
  adaptive?: boolean;
  /** Auto-detect device capabilities and adjust initial quality (default: true) */
  autoDetectDevice?: boolean;
  /** Number of frames to average for FPS calculation (default: 60) */
  sampleFrames?: number;
  /** Callback when quality level changes */
  onQualityChange?: (level: QualityLevel) => void;
  /** Callback when FPS drops below threshold */
  onLowFps?: (fps: number) => void;
}

/**
 * PerformanceMonitor component
 * Monitors FPS and adjusts quality settings adaptively
 * 
 * Automatically detects device capabilities and adjusts initial quality:
 * - Mobile devices: start at "low" quality
 * - Low-end devices: start at "low" quality
 * - Tablets: start at "medium" quality
 * - Desktop: start at "high" quality
 * 
 * @example
 * ```tsx
 * <ThreeCanvas>
 *   <PerformanceMonitor 
 *     targetFps={60} 
 *     autoDetectDevice
 *     onQualityChange={(level) => console.log('Quality:', level)}
 *   >
 *     <Scene />
 *   </PerformanceMonitor>
 * </ThreeCanvas>
 * 
 * // In child components
 * const { quality, settings } = usePerformance();
 * ```
 */
export function PerformanceMonitor({
  children,
  targetFps = 60,
  initialQuality = "medium",
  adaptive = true,
  autoDetectDevice = true,
  sampleFrames = 60,
  onQualityChange,
  onLowFps,
}: PerformanceMonitorProps) {
  const deviceCapabilities = useDeviceDetection();
  
  // Determine initial quality based on device capabilities
  const getInitialQuality = useCallback((): QualityLevel => {
    if (!autoDetectDevice) return initialQuality;
    
    const { deviceType, isLowEnd, performanceTier } = deviceCapabilities;
    
    // Low-end devices always start at low quality
    if (isLowEnd) return "low";
    
    // Mobile devices start at low quality
    if (deviceType === "mobile") return "low";
    
    // Tablets start at medium quality
    if (deviceType === "tablet") return "medium";
    
    // Desktop devices based on performance tier
    if (performanceTier === 3) return "high";
    if (performanceTier === 2) return "medium";
    return "low";
  }, [autoDetectDevice, initialQuality, deviceCapabilities]);
  
  const [quality, setQualityState] = useState<QualityLevel>(() => getInitialQuality());
  const [fps, setFps] = useState(60);
  const [isAdaptive, setIsAdaptive] = useState(adaptive);
  
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const fpsHistoryRef = useRef<number[]>([]);
  
  const { gl } = useThree();
  
  // Update quality when device capabilities change
  useEffect(() => {
    if (autoDetectDevice) {
      const newQuality = getInitialQuality();
      if (newQuality !== quality) {
        setQualityState(newQuality);
        onQualityChange?.(newQuality);
      }
    }
  }, [autoDetectDevice, deviceCapabilities, getInitialQuality, quality, onQualityChange]);

  // Calculate average FPS
  const calculateAverageFps = useCallback(() => {
    const history = fpsHistoryRef.current;
    if (history.length === 0) return 60;
    const sum = history.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / history.length);
  }, []);

  // Determine quality level based on FPS
  const determineQualityLevel = useCallback(
    (currentFps: number): QualityLevel => {
      if (currentFps >= targetFps * 0.95) {
        return "high";
      } else if (currentFps >= targetFps * 0.85) {
        return "medium";
      } else {
        return "low";
      }
    },
    [targetFps]
  );

  // Update quality level
  const updateQuality = useCallback(
    (newQuality: QualityLevel) => {
      setQualityState(newQuality);
      onQualityChange?.(newQuality);
    },
    [onQualityChange]
  );

  // Set quality manually
  const setQuality = useCallback(
    (level: QualityLevel) => {
      updateQuality(level);
    },
    [updateQuality]
  );

  // Toggle adaptive mode
  const setAdaptive = useCallback((enabled: boolean) => {
    setIsAdaptive(enabled);
  }, []);

  // Monitor FPS on each frame
  useFrame(() => {
    frameCountRef.current++;
    const now = performance.now();
    const delta = now - lastTimeRef.current;

    // Update every second
    if (delta >= 1000) {
      const currentFps = Math.round((frameCountRef.current * 1000) / delta);
      fpsHistoryRef.current.push(currentFps);

      // Keep only last N frames
      if (fpsHistoryRef.current.length > sampleFrames) {
        fpsHistoryRef.current.shift();
      }

      const averageFps = calculateAverageFps();
      setFps(averageFps);

      // Check for low FPS
      if (averageFps < targetFps * 0.7) {
        onLowFps?.(averageFps);
      }

      // Adjust quality if adaptive mode is enabled
      if (isAdaptive) {
        const newQuality = determineQualityLevel(averageFps);
        if (newQuality !== quality) {
          updateQuality(newQuality);
        }
      }

      frameCountRef.current = 0;
      lastTimeRef.current = now;
    }
  });

  // Apply quality settings to WebGL renderer
  useEffect(() => {
    const settings = QUALITY_PRESETS[quality];
    
    // Update pixel ratio
    gl.setPixelRatio(settings.dpr);
    
    // Update shadow map settings (if shadows are enabled)
    if (gl.shadowMap) {
      gl.shadowMap.enabled = quality !== "low";
    }
  }, [quality, gl]);

  const settings = QUALITY_PRESETS[quality];

  const contextValue: PerformanceContextValue = {
    quality,
    fps,
    settings,
    setQuality,
    setAdaptive,
    isAdaptive,
  };

  return (
    <PerformanceContext.Provider value={contextValue}>
      {children}
    </PerformanceContext.Provider>
  );
}
