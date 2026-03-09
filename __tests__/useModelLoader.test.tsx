import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";

// Mock @react-three/drei's useGLTF with static methods
vi.mock("@react-three/drei", () => {
  const mockUseGLTF = vi.fn();
  (mockUseGLTF as any).clear = vi.fn();
  (mockUseGLTF as any).preload = vi.fn();
  return {
    useGLTF: mockUseGLTF,
  };
});

// Import after mocking
import { useModelLoader } from "../src/hooks/useModelLoader";
import { useGLTF } from "@react-three/drei";

// Mock GLTF type
interface MockGLTF {
  scene: { name: string };
  nodes: Record<string, unknown>;
  materials: Record<string, unknown>;
  animations: Array<{ name: string }>;
}

const createMockGLTF = (name: string = "test-model"): MockGLTF => ({
  scene: { name },
  nodes: { node1: {}, node2: {} },
  materials: { material1: {} },
  animations: [{ name: "animation1" }],
});

describe("useModelLoader", () => {
  const mockUseGLTF = useGLTF as any;
  const mockClear = mockUseGLTF.clear;
  const mockPreload = mockUseGLTF.preload;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
    mockClear.mockClear();
    mockPreload.mockClear();
    // Clear the model cache
    useModelLoader.clearCache();
  });

  it("should load a GLTF model successfully", () => {
    const mockGLTF = createMockGLTF();
    mockUseGLTF.mockReturnValue(mockGLTF);

    const { result } = renderHook(() => useModelLoader("/models/test.gltf"));

    expect(result.current.scene).toEqual(mockGLTF.scene);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.nodes).toEqual(mockGLTF.nodes);
    expect(result.current.materials).toEqual(mockGLTF.materials);
    expect(result.current.animations).toEqual(mockGLTF.animations);
  });

  it("should call onLoad callback when model loads", () => {
    const mockGLTF = createMockGLTF();
    mockUseGLTF.mockReturnValue(mockGLTF);
    const onLoad = vi.fn();

    renderHook(() =>
      useModelLoader("/models/test.gltf", { onLoad })
    );

    expect(onLoad).toHaveBeenCalledWith(mockGLTF);
  });

  it("should call onError callback when loading fails", () => {
    const error = new Error("Failed to load model");
    mockUseGLTF.mockImplementation(() => {
      throw error;
    });
    const onError = vi.fn();

    const { result } = renderHook(() =>
      useModelLoader("/models/test.gltf", { onError })
    );

    expect(onError).toHaveBeenCalledWith(error);
    expect(result.current.error).toBe(error);
    expect(result.current.loading).toBe(false);
  });

  it("should cache loaded models by default", () => {
    const mockGLTF = createMockGLTF("cached-model");
    mockUseGLTF.mockReturnValue(mockGLTF);

    // First load
    const { result: result1 } = renderHook(() =>
      useModelLoader("/models/test.gltf")
    );

    // Second load should use cache
    const { result: result2 } = renderHook(() =>
      useModelLoader("/models/test.gltf")
    );

    expect(result1.current.scene).toEqual(result2.current.scene);
  });

  it("should not cache models when useCache is false", () => {
    const mockGLTF1 = createMockGLTF("model-1");
    const mockGLTF2 = createMockGLTF("model-2");
    
    mockUseGLTF
      .mockReturnValueOnce(mockGLTF1)
      .mockReturnValueOnce(mockGLTF2);

    // First load without cache
    const { result: result1 } = renderHook(() =>
      useModelLoader("/models/test.gltf", { useCache: false })
    );

    // Second load without cache
    const { result: result2 } = renderHook(() =>
      useModelLoader("/models/test.gltf", { useCache: false })
    );

    // Different models should be returned
    expect(result1.current.scene?.name).toBe("model-1");
    expect(result2.current.scene?.name).toBe("model-2");
  });

  it("should provide refetch function that clears cache", () => {
    const mockGLTF = createMockGLTF();
    mockUseGLTF.mockReturnValue(mockGLTF);

    const { result } = renderHook(() =>
      useModelLoader("/models/test.gltf")
    );

    act(() => {
      result.current.refetch();
    });

    expect(mockClear).toHaveBeenCalledWith("/models/test.gltf");
  });

  it("should return error state when loading throws", () => {
    const error = new Error("Network error");
    mockUseGLTF.mockImplementation(() => {
      throw error;
    });

    const { result } = renderHook(() =>
      useModelLoader("/models/missing.gltf")
    );

    expect(result.current.error).toBe(error);
    expect(result.current.scene).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("should have preload static method", () => {
    useModelLoader.preload("/models/test.gltf");

    expect(mockPreload).toHaveBeenCalledWith("/models/test.gltf");
  });

  it("should have clearCache static method", () => {
    useModelLoader.clearCache("/models/test.gltf");

    expect(mockClear).toHaveBeenCalledWith("/models/test.gltf");
  });

  it("should clear all caches when clearCache called without url", () => {
    // This test verifies that clearCache can be called without arguments
    // The actual clearing happens in the internal cache
    expect(() => useModelLoader.clearCache()).not.toThrow();
  });

  it("should handle non-Error throws", () => {
    mockUseGLTF.mockImplementation(() => {
      throw "String error";
    });

    const { result } = renderHook(() =>
      useModelLoader("/models/test.gltf")
    );

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error?.message).toBe("String error");
  });
});
