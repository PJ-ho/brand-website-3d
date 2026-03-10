"use client";

import { useState, useEffect } from "react";

/**
 * Device type classification
 */
export type DeviceType = "mobile" | "tablet" | "desktop";

/**
 * Device capabilities detection result
 */
export interface DeviceCapabilities {
  /** Device type classification */
  deviceType: DeviceType;
  /** Whether device is considered mobile */
  isMobile: boolean;
  /** Whether device is considered low-end */
  isLowEnd: boolean;
  /** Estimated device performance tier (1-3) */
  performanceTier: 1 | 2 | 3;
  /** Number of logical CPU cores */
  cpuCores: number;
  /** Device memory in GB (if available) */
  deviceMemory: number | null;
  /** Screen width in pixels */
  screenWidth: number;
  /** Screen height in pixels */
  screenHeight: number;
  /** Device pixel ratio */
  pixelRatio: number;
  /** Whether WebGL is supported */
  webglSupported: boolean;
  /** Whether touch is supported */
  touchSupported: boolean;
  /** Battery level (if available, 0-1) */
  batteryLevel: number | null;
  /** Whether device is on battery saver mode */
  batterySaver: boolean;
}

/**
 * Default device capabilities (SSR-safe)
 */
const defaultCapabilities: DeviceCapabilities = {
  deviceType: "desktop",
  isMobile: false,
  isLowEnd: false,
  performanceTier: 2,
  cpuCores: 4,
  deviceMemory: null,
  screenWidth: 1920,
  screenHeight: 1080,
  pixelRatio: 1,
  webglSupported: true,
  touchSupported: false,
  batteryLevel: null,
  batterySaver: false,
};

/**
 * Detect device type based on screen width
 */
function detectDeviceType(width: number): DeviceType {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

/**
 * Detect if device is low-end based on hardware capabilities
 */
function detectLowEndDevice(
  cpuCores: number,
  deviceMemory: number | null,
  batterySaver: boolean
): boolean {
  // Battery saver mode indicates low-end or power-saving
  if (batterySaver) return true;

  // Low CPU cores indicates low-end device
  if (cpuCores <= 2) return true;

  // Low memory indicates low-end device
  if (deviceMemory !== null && deviceMemory <= 2) return true;

  return false;
}

/**
 * Calculate performance tier (1-3)
 */
function calculatePerformanceTier(
  deviceType: DeviceType,
  isLowEnd: boolean,
  cpuCores: number,
  deviceMemory: number | null
): 1 | 2 | 3 {
  // Low-end devices always get tier 1
  if (isLowEnd) return 1;

  // Mobile devices get tier 1 or 2
  if (deviceType === "mobile") {
    if (cpuCores >= 6 && (deviceMemory === null || deviceMemory >= 4)) {
      return 2;
    }
    return 1;
  }

  // Tablet devices get tier 2
  if (deviceType === "tablet") {
    return 2;
  }

  // Desktop devices get tier 2 or 3
  if (cpuCores >= 8 && (deviceMemory === null || deviceMemory >= 8)) {
    return 3;
  }
  return 2;
}

/**
 * Check WebGL support
 */
function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return gl !== null;
  } catch (e) {
    return false;
  }
}

/**
 * Hook to detect device capabilities and performance tier
 * 
 * @example
 * ```tsx
 * const { deviceType, isMobile, performanceTier } = useDeviceDetection();
 * 
 * if (isMobile) {
 *   // Apply mobile optimizations
 * }
 * ```
 */
export function useDeviceDetection(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(defaultCapabilities);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Detect basic device info
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const pixelRatio = window.devicePixelRatio;
    const deviceType = detectDeviceType(screenWidth);
    const isMobile = deviceType === "mobile";
    const touchSupported = "ontouchstart" in window;
    const webglSupported = checkWebGLSupport();

    // Detect hardware capabilities
    const cpuCores = navigator.hardwareConcurrency || 4;
    
    // @ts-ignore - deviceMemory is not in all browsers
    const deviceMemory = navigator.deviceMemory || null;

    // Detect battery status (if available)
    let batteryLevel: number | null = null;
    let batterySaver = false;

    // @ts-ignore - getBattery is not standard
    if (navigator.getBattery) {
      // @ts-ignore
      navigator.getBattery().then((battery: any) => {
        batteryLevel = battery.level;
        batterySaver = !battery.charging && battery.level <= 0.2;

        const isLowEnd = detectLowEndDevice(cpuCores, deviceMemory, batterySaver);
        const performanceTier = calculatePerformanceTier(
          deviceType,
          isLowEnd,
          cpuCores,
          deviceMemory
        );

        setCapabilities({
          deviceType,
          isMobile,
          isLowEnd,
          performanceTier,
          cpuCores,
          deviceMemory,
          screenWidth,
          screenHeight,
          pixelRatio,
          webglSupported,
          touchSupported,
          batteryLevel,
          batterySaver,
        });
      });
    } else {
      // No battery API, calculate without battery info
      const isLowEnd = detectLowEndDevice(cpuCores, deviceMemory, false);
      const performanceTier = calculatePerformanceTier(
        deviceType,
        isLowEnd,
        cpuCores,
        deviceMemory
      );

      setCapabilities({
        deviceType,
        isMobile,
        isLowEnd,
        performanceTier,
        cpuCores,
        deviceMemory,
        screenWidth,
        screenHeight,
        pixelRatio,
        webglSupported,
        touchSupported,
        batteryLevel,
        batterySaver,
      });
    }

    // Handle resize events
    const handleResize = () => {
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      const newDeviceType = detectDeviceType(newWidth);
      const newIsMobile = newDeviceType === "mobile";

      setCapabilities((prev) => ({
        ...prev,
        screenWidth: newWidth,
        screenHeight: newHeight,
        deviceType: newDeviceType,
        isMobile: newIsMobile,
      }));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return capabilities;
}

/**
 * Get recommended 3D performance settings based on device capabilities
 */
export function getRecommendedPerformanceSettings(capabilities: DeviceCapabilities): {
  pixelRatio: number;
  enableShadows: boolean;
  enableAntialias: boolean;
  geometryDetail: "low" | "medium" | "high";
  maxParticles: number;
  targetFps: number;
} {
  const { deviceType, isLowEnd, performanceTier, pixelRatio } = capabilities;

  // Low-end devices: minimal settings
  if (isLowEnd || performanceTier === 1) {
    return {
      pixelRatio: Math.min(pixelRatio, 1),
      enableShadows: false,
      enableAntialias: false,
      geometryDetail: "low",
      maxParticles: 500,
      targetFps: 30,
    };
  }

  // Mobile devices: reduced settings
  if (deviceType === "mobile") {
    return {
      pixelRatio: Math.min(pixelRatio, 1.5),
      enableShadows: false,
      enableAntialias: false,
      geometryDetail: "medium",
      maxParticles: 1000,
      targetFps: 30,
    };
  }

  // Tablet devices: balanced settings
  if (deviceType === "tablet") {
    return {
      pixelRatio: Math.min(pixelRatio, 1.5),
      enableShadows: true,
      enableAntialias: true,
      geometryDetail: "medium",
      maxParticles: 2000,
      targetFps: 60,
    };
  }

  // Desktop with high performance: full quality
  if (performanceTier === 3) {
    return {
      pixelRatio: Math.min(pixelRatio, 2),
      enableShadows: true,
      enableAntialias: true,
      geometryDetail: "high",
      maxParticles: 5000,
      targetFps: 60,
    };
  }

  // Desktop with medium performance: balanced settings
  return {
    pixelRatio: Math.min(pixelRatio, 2),
    enableShadows: true,
    enableAntialias: true,
    geometryDetail: "medium",
    maxParticles: 3000,
    targetFps: 60,
  };
}
