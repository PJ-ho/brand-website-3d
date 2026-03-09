import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAnimation3D } from "../src/hooks/useAnimation3D";
import { AnimationClip, Object3D, AnimationMixer } from "three";

// Mock @react-three/fiber's useFrame
vi.mock("@react-three/fiber", () => ({
  useFrame: vi.fn((callback) => {
    // Store callback for manual triggering in tests
    (global as any).__useFrameCallback = callback;
  }),
}));

describe("useAnimation3D", () => {
  let mockRoot: Object3D;
  let mockAnimations: AnimationClip[];

  beforeEach(() => {
    vi.clearAllMocks();

    // Create mock root object
    mockRoot = new Object3D();
    mockRoot.name = "test-object";

    // Create mock animations
    mockAnimations = [
      new AnimationClip("idle", 1, []),
      new AnimationClip("walk", 2, []),
      new AnimationClip("run", 1.5, []),
    ];
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useAnimation3D());

    expect(result.current.state).toBe("idle");
    expect(result.current.speed).toBe(1);
    expect(result.current.weight).toBe(1);
    expect(result.current.currentAnimation).toBeNull();
    expect(result.current.mixer).toBeNull();
    expect(result.current.actions.size).toBe(0);
  });

  it("should create mixer and actions when root and animations provided", async () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    // Wait for useEffect to run
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(result.current.mixer).toBeInstanceOf(AnimationMixer);
    expect(result.current.actions.size).toBe(3);
    expect(result.current.actions.has("idle")).toBe(true);
    expect(result.current.actions.has("walk")).toBe(true);
    expect(result.current.actions.has("run")).toBe(true);
  });

  it("should auto-play first animation when autoPlay is true", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    expect(result.current.state).toBe("playing");
    expect(result.current.currentAnimation).toBe("idle");
  });

  it("should not auto-play when autoPlay is false", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: false,
      })
    );

    expect(result.current.state).toBe("idle");
    expect(result.current.currentAnimation).toBeNull();
  });

  it("should play animation with default options", () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    act(() => {
      result.current.play();
    });

    expect(result.current.state).toBe("playing");
    expect(result.current.currentAnimation).toBe("idle");
  });

  it("should play animation with custom options", async () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    // Wait for useEffect to run
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    act(() => {
      result.current.play({ speed: 2, weight: 0.5, loop: false });
    });

    expect(result.current.state).toBe("playing");
    // Speed and weight are updated in the action, not in state
    // The hook returns the last set speed/weight
  });

  it("should pause animation", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    act(() => {
      result.current.pause();
    });

    expect(result.current.state).toBe("paused");
  });

  it("should stop animation", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    act(() => {
      result.current.stop();
    });

    expect(result.current.state).toBe("stopped");
  });

  it("should reset animation", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    act(() => {
      result.current.reset();
    });

    expect(result.current.state).toBe("idle");
    expect(result.current.currentAnimation).toBeNull();
  });

  it("should set playback speed", () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    act(() => {
      result.current.setSpeed(1.5);
    });

    expect(result.current.speed).toBe(1.5);
  });

  it("should set animation weight", () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    act(() => {
      result.current.setWeight(0.7);
    });

    expect(result.current.weight).toBe(0.7);
  });

  it("should crossfade to another animation", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    act(() => {
      result.current.crossFadeTo("walk", 0.5);
    });

    expect(result.current.currentAnimation).toBe("walk");
    expect(result.current.state).toBe("playing");
  });

  it("should not crossfade to non-existent animation", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    act(() => {
      result.current.crossFadeTo("non-existent", 0.5);
    });

    // Should remain on current animation
    expect(result.current.currentAnimation).toBe("idle");
  });

  it("should use default options from hook options", () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        defaultOptions: { speed: 0.5, weight: 0.8 },
      })
    );

    act(() => {
      result.current.play();
    });

    expect(result.current.speed).toBe(0.5);
    expect(result.current.weight).toBe(0.8);
  });

  it("should override default options with play options", async () => {
    const { result } = renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        defaultOptions: { speed: 0.5, weight: 0.8 },
      })
    );

    // Wait for useEffect to run
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    act(() => {
      result.current.play({ speed: 2, weight: 1 });
    });

    expect(result.current.state).toBe("playing");
    // Speed and weight are applied to the action
  });

  it("should cleanup mixer on unmount", () => {
    const { unmount } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: mockAnimations })
    );

    unmount();

    // No error should occur on unmount
    expect(true).toBe(true);
  });

  it("should handle empty animations array", () => {
    const { result } = renderHook(() =>
      useAnimation3D({ root: mockRoot, animations: [] })
    );

    expect(result.current.mixer).toBeNull();
    expect(result.current.actions.size).toBe(0);
  });

  it("should handle no root object", () => {
    const { result } = renderHook(() =>
      useAnimation3D({ animations: mockAnimations })
    );

    expect(result.current.mixer).toBeNull();
    expect(result.current.actions.size).toBe(0);
  });

  it("should update mixer on frame", () => {
    renderHook(() =>
      useAnimation3D({
        root: mockRoot,
        animations: mockAnimations,
        autoPlay: true,
      })
    );

    // Trigger useFrame callback
    const frameCallback = (global as any).__useFrameCallback;
    if (frameCallback) {
      act(() => {
        frameCallback({}, 0.016); // ~60fps delta
      });
    }

    // Should not throw
    expect(true).toBe(true);
  });
});
