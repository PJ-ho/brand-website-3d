import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { 
  useDeviceDetection, 
  getRecommendedPerformanceSettings,
  DeviceCapabilities,
  DeviceType 
} from "@/hooks/useDeviceDetection";

// Mock window and navigator
const mockWindow = (options: {
  innerWidth?: number;
  innerHeight?: number;
  devicePixelRatio?: number;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  touchSupported?: boolean;
}) => {
  const {
    innerWidth = 1920,
    innerHeight = 1080,
    devicePixelRatio = 1,
    hardwareConcurrency = 4,
    deviceMemory,
    touchSupported = false,
  } = options;

  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: innerWidth,
  });

  Object.defineProperty(window, "innerHeight", {
    writable: true,
    configurable: true,
    value: innerHeight,
  });

  Object.defineProperty(window, "devicePixelRatio", {
    writable: true,
    configurable: true,
    value: devicePixelRatio,
  });

  Object.defineProperty(navigator, "hardwareConcurrency", {
    writable: true,
    configurable: true,
    value: hardwareConcurrency,
  });

  Object.defineProperty(navigator, "deviceMemory", {
    writable: true,
    configurable: true,
    value: deviceMemory,
  });

  if (touchSupported) {
    window.ontouchstart = vi.fn();
  } else {
    delete (window as any).ontouchstart;
  }
};

// Mock WebGL
const mockWebGL = (supported: boolean) => {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => 
    supported ? {} : null
  ) as any;
};

describe("useDeviceDetection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockWebGL(true);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("Device Type Detection", () => {
    it("should detect mobile device (< 768px)", async () => {
      mockWindow({ innerWidth: 375, innerHeight: 667 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      // Wait for useEffect to run
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceType).toBe("mobile");
      expect(result.current.isMobile).toBe(true);
    });

    it("should detect tablet device (768px - 1024px)", async () => {
      mockWindow({ innerWidth: 768, innerHeight: 1024 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceType).toBe("tablet");
      expect(result.current.isMobile).toBe(false);
    });

    it("should detect desktop device (> 1024px)", async () => {
      mockWindow({ innerWidth: 1920, innerHeight: 1080 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceType).toBe("desktop");
      expect(result.current.isMobile).toBe(false);
    });

    it("should update device type on resize", async () => {
      mockWindow({ innerWidth: 1920, innerHeight: 1080 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceType).toBe("desktop");

      // Resize to mobile
      await act(async () => {
        window.innerWidth = 375;
        window.dispatchEvent(new Event("resize"));
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceType).toBe("mobile");
      expect(result.current.isMobile).toBe(true);
    });
  });

  describe("Hardware Detection", () => {
    it("should detect CPU cores", async () => {
      mockWindow({ hardwareConcurrency: 8 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.cpuCores).toBe(8);
    });

    it("should detect device memory if available", async () => {
      mockWindow({ deviceMemory: 16 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceMemory).toBe(16);
    });

    it("should handle missing device memory", async () => {
      mockWindow({ deviceMemory: undefined as any });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.deviceMemory).toBe(null);
    });

    it("should detect touch support", async () => {
      mockWindow({ touchSupported: true });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.touchSupported).toBe(true);
    });

    it("should detect device pixel ratio", async () => {
      mockWindow({ devicePixelRatio: 2 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.pixelRatio).toBe(2);
    });
  });

  describe("WebGL Support", () => {
    it("should detect WebGL support", async () => {
      mockWindow({});
      mockWebGL(true);
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.webglSupported).toBe(true);
    });

    it("should detect lack of WebGL support", async () => {
      mockWindow({});
      mockWebGL(false);
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.webglSupported).toBe(false);
    });
  });

  describe("Low-End Device Detection", () => {
    it("should detect low-end device with low CPU cores", async () => {
      mockWindow({ hardwareConcurrency: 2, innerWidth: 1920 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.isLowEnd).toBe(true);
    });

    it("should detect low-end device with low memory", async () => {
      mockWindow({ deviceMemory: 2, innerWidth: 1920 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.isLowEnd).toBe(true);
    });

    it("should not flag high-end desktop as low-end", async () => {
      mockWindow({ 
        hardwareConcurrency: 8, 
        deviceMemory: 16, 
        innerWidth: 1920 
      });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.isLowEnd).toBe(false);
    });
  });

  describe("Performance Tier", () => {
    it("should assign tier 1 to low-end devices", async () => {
      mockWindow({ hardwareConcurrency: 2, innerWidth: 1920 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(1);
    });

    it("should assign tier 1 to mobile devices with low specs", async () => {
      mockWindow({ 
        hardwareConcurrency: 4, 
        deviceMemory: 2,
        innerWidth: 375 
      });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(1);
    });

    it("should assign tier 2 to mobile devices with high specs", async () => {
      mockWindow({ 
        hardwareConcurrency: 6, 
        deviceMemory: 4,
        innerWidth: 375 
      });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(2);
    });

    it("should assign tier 2 to tablet devices", async () => {
      mockWindow({ innerWidth: 768 });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(2);
    });

    it("should assign tier 2 to desktop with medium specs", async () => {
      mockWindow({ 
        hardwareConcurrency: 4, 
        deviceMemory: 4,
        innerWidth: 1920 
      });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(2);
    });

    it("should assign tier 3 to high-end desktop", async () => {
      mockWindow({ 
        hardwareConcurrency: 8, 
        deviceMemory: 8,
        innerWidth: 1920 
      });
      
      const { result } = renderHook(() => useDeviceDetection());
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      expect(result.current.performanceTier).toBe(3);
    });
  });

  describe("Default Capabilities", () => {
    it("should return default capabilities before detection completes", () => {
      const { result } = renderHook(() => useDeviceDetection());
      
      // Initial render returns default capabilities
      expect(result.current.deviceType).toBe("desktop");
      expect(result.current.isMobile).toBe(false);
      // Note: performanceTier may be updated immediately by useEffect
      expect([1, 2, 3]).toContain(result.current.performanceTier);
    });
  });
});

describe("getRecommendedPerformanceSettings", () => {
  it("should recommend minimal settings for low-end devices", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "desktop",
      isMobile: false,
      isLowEnd: true,
      performanceTier: 1,
      cpuCores: 2,
      deviceMemory: 2,
      screenWidth: 1920,
      screenHeight: 1080,
      pixelRatio: 1,
      webglSupported: true,
      touchSupported: false,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(1);
    expect(settings.enableShadows).toBe(false);
    expect(settings.enableAntialias).toBe(false);
    expect(settings.geometryDetail).toBe("low");
    expect(settings.maxParticles).toBe(500);
    expect(settings.targetFps).toBe(30);
  });

  it("should recommend reduced settings for mobile devices", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "mobile",
      isMobile: true,
      isLowEnd: false,
      performanceTier: 2,
      cpuCores: 6,
      deviceMemory: 4,
      screenWidth: 375,
      screenHeight: 667,
      pixelRatio: 2,
      webglSupported: true,
      touchSupported: true,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(1.5);
    expect(settings.enableShadows).toBe(false);
    expect(settings.enableAntialias).toBe(false);
    expect(settings.geometryDetail).toBe("medium");
    expect(settings.maxParticles).toBe(1000);
    expect(settings.targetFps).toBe(30);
  });

  it("should recommend balanced settings for tablet devices", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "tablet",
      isMobile: false,
      isLowEnd: false,
      performanceTier: 2,
      cpuCores: 4,
      deviceMemory: 4,
      screenWidth: 768,
      screenHeight: 1024,
      pixelRatio: 1.5,
      webglSupported: true,
      touchSupported: true,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(1.5);
    expect(settings.enableShadows).toBe(true);
    expect(settings.enableAntialias).toBe(true);
    expect(settings.geometryDetail).toBe("medium");
    expect(settings.maxParticles).toBe(2000);
    expect(settings.targetFps).toBe(60);
  });

  it("should recommend full quality for high-end desktop", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "desktop",
      isMobile: false,
      isLowEnd: false,
      performanceTier: 3,
      cpuCores: 8,
      deviceMemory: 16,
      screenWidth: 1920,
      screenHeight: 1080,
      pixelRatio: 2,
      webglSupported: true,
      touchSupported: false,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(2);
    expect(settings.enableShadows).toBe(true);
    expect(settings.enableAntialias).toBe(true);
    expect(settings.geometryDetail).toBe("high");
    expect(settings.maxParticles).toBe(5000);
    expect(settings.targetFps).toBe(60);
  });

  it("should recommend balanced settings for medium desktop", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "desktop",
      isMobile: false,
      isLowEnd: false,
      performanceTier: 2,
      cpuCores: 4,
      deviceMemory: 4,
      screenWidth: 1920,
      screenHeight: 1080,
      pixelRatio: 1.5,
      webglSupported: true,
      touchSupported: false,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(1.5);
    expect(settings.enableShadows).toBe(true);
    expect(settings.enableAntialias).toBe(true);
    expect(settings.geometryDetail).toBe("medium");
    expect(settings.maxParticles).toBe(3000);
    expect(settings.targetFps).toBe(60);
  });

  it("should cap pixel ratio at available device pixel ratio", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "desktop",
      isMobile: false,
      isLowEnd: false,
      performanceTier: 3,
      cpuCores: 8,
      deviceMemory: 16,
      screenWidth: 1920,
      screenHeight: 1080,
      pixelRatio: 1,
      webglSupported: true,
      touchSupported: false,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    // Should cap at device's actual pixel ratio
    expect(settings.pixelRatio).toBe(1);
  });

  it("should recommend tier 1 settings even for mobile with tier 2", () => {
    const capabilities: DeviceCapabilities = {
      deviceType: "mobile",
      isMobile: true,
      isLowEnd: false,
      performanceTier: 1, // Mobile can still be tier 1
      cpuCores: 4,
      deviceMemory: 2,
      screenWidth: 375,
      screenHeight: 667,
      pixelRatio: 2,
      webglSupported: true,
      touchSupported: true,
      batteryLevel: null,
      batterySaver: false,
    };

    const settings = getRecommendedPerformanceSettings(capabilities);
    
    expect(settings.pixelRatio).toBe(1);
    expect(settings.enableShadows).toBe(false);
    expect(settings.geometryDetail).toBe("low");
  });
});
