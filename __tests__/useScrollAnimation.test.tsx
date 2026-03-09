import { renderHook, act } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  createFadeInConfig,
  createParallaxConfig,
  createPinConfig,
} from "@/hooks/useScrollAnimation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Mock GSAP and ScrollTrigger
vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    to: vi.fn(() => ({
      kill: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
    })),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    getAll: vi.fn(() => [
      {
        kill: vi.fn(),
        refresh: vi.fn(),
        vars: { trigger: ".test-element" },
      },
    ]),
    refresh: vi.fn(),
  },
}));

describe("useScrollAnimation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("createAnimation", () => {
    it("should create animation with default options", () => {
      const { result } = renderHook(() => useScrollAnimation());

      const animation = result.current.createAnimation({
        target: ".test-element",
      });

      expect(animation.tween).toBeDefined();
      expect(animation.kill).toBeDefined();
      expect(animation.pause).toBeDefined();
      expect(animation.resume).toBeDefined();
      expect(animation.refresh).toBeDefined();
    });

    it("should create animation with custom animation properties", () => {
      const { result } = renderHook(() => useScrollAnimation());

      result.current.createAnimation({
        target: ".test-element",
        animationVars: { opacity: 0, x: 100 },
        duration: 2,
        ease: "power4.inOut",
      });

      // Verify gsap.to was called with correct parameters
      expect(gsap.to).toHaveBeenCalledWith(
        ".test-element",
        expect.objectContaining({
          opacity: 0,
          x: 100,
          duration: 2,
          ease: "power4.inOut",
          scrollTrigger: expect.any(Object),
        })
      );
    });

    it("should create animation with ScrollTrigger options", () => {
      const { result } = renderHook(() => useScrollAnimation());

      result.current.createAnimation({
        target: ".test-element",
        scrollTriggerVars: {
          start: "top center",
          end: "bottom top",
          scrub: 1,
        },
      });

      expect(gsap.to).toHaveBeenCalledWith(
        ".test-element",
        expect.objectContaining({
          scrollTrigger: expect.objectContaining({
            trigger: ".test-element",
            start: "top center",
            end: "bottom top",
            scrub: 1,
          }),
        })
      );
    });

    it("should accept Element as target", () => {
      const { result } = renderHook(() => useScrollAnimation());

      const element = document.createElement("div");
      const animation = result.current.createAnimation({
        target: element,
      });

      expect(animation.tween).toBeDefined();
    });

    it("should call animation control methods without errors", () => {
      const { result } = renderHook(() => useScrollAnimation());

      const animation = result.current.createAnimation({
        target: ".test-element",
      });

      // These should not throw
      expect(() => animation.kill()).not.toThrow();
      expect(() => animation.pause()).not.toThrow();
      expect(() => animation.resume()).not.toThrow();
      expect(() => animation.refresh()).not.toThrow();
    });
  });

  describe("refreshAll", () => {
    it("should refresh all ScrollTriggers", () => {
      const { result } = renderHook(() => useScrollAnimation());

      result.current.refreshAll();

      expect(ScrollTrigger.refresh).toHaveBeenCalled();
    });
  });

  describe("killAll", () => {
    it("should kill all tracked animations", () => {
      const { result } = renderHook(() => useScrollAnimation());

      // Create multiple animations
      const anim1 = result.current.createAnimation({ target: ".test-1" });
      const anim2 = result.current.createAnimation({ target: ".test-2" });
      const anim3 = result.current.createAnimation({ target: ".test-3" });

      act(() => {
        result.current.killAll();
      });

      // Each animation's kill should be called once
      expect(anim1.tween?.kill).toHaveBeenCalled();
      expect(anim2.tween?.kill).toHaveBeenCalled();
      expect(anim3.tween?.kill).toHaveBeenCalled();
    });

    it("should clear animations list", () => {
      const { result } = renderHook(() => useScrollAnimation());

      result.current.createAnimation({ target: ".test-1" });
      result.current.createAnimation({ target: ".test-2" });

      act(() => {
        result.current.killAll();
      });

      vi.clearAllMocks();

      // Create new animations after killAll
      result.current.createAnimation({ target: ".test-3" });

      // gsap.to should have been called for the new animation
      expect(gsap.to).toHaveBeenCalled();
    });
  });

  describe("cleanup on unmount", () => {
    it("should kill all animations when component unmounts", () => {
      const { result, unmount } = renderHook(() => useScrollAnimation());

      const anim1 = result.current.createAnimation({ target: ".test-1" });
      const anim2 = result.current.createAnimation({ target: ".test-2" });

      unmount();

      expect(anim1.tween?.kill).toHaveBeenCalled();
      expect(anim2.tween?.kill).toHaveBeenCalled();
    });
  });

  describe("containerRef", () => {
    it("should provide a container ref", () => {
      const { result } = renderHook(() => useScrollAnimation());

      expect(result.current.containerRef).toBeDefined();
      expect(result.current.containerRef.current).toBeNull();
    });
  });
});

describe("Utility functions", () => {
  describe("createFadeInConfig", () => {
    it("should create fade-in config with defaults", () => {
      const config = createFadeInConfig(".test-element");

      expect(config.target).toBe(".test-element");
      expect(config.animationVars).toEqual({
        opacity: 1,
        y: 0,
        from: { opacity: 0, y: 50 },
      });
      expect(config.duration).toBe(1);
      expect(config.scrollTriggerVars).toEqual({
        start: "top 80%",
        end: "bottom 20%",
        scrub: false,
      });
    });

    it("should create fade-in config with custom options", () => {
      const config = createFadeInConfig(".test-element", {
        y: 100,
        duration: 2,
        start: "top center",
        end: "bottom top",
        scrub: 1,
      });

      expect(config.animationVars).toEqual({
        opacity: 1,
        y: 0,
        from: { opacity: 0, y: 100 },
      });
      expect(config.duration).toBe(2);
      expect(config.scrollTriggerVars).toEqual({
        start: "top center",
        end: "bottom top",
        scrub: 1,
      });
    });
  });

  describe("createParallaxConfig", () => {
    it("should create parallax config with default speed", () => {
      const config = createParallaxConfig(".test-element");

      expect(config.target).toBe(".test-element");
      expect(config.scrollTriggerVars?.scrub).toBe(true);
      expect(config.scrollTriggerVars?.start).toBe("top bottom");
      expect(config.scrollTriggerVars?.end).toBe("bottom top");
    });

    it("should create parallax config with custom speed", () => {
      const config = createParallaxConfig(".test-element", 1);

      expect(config.target).toBe(".test-element");
      // Speed 1 means full window height
      expect(config.animationVars?.y).toBeInstanceOf(Function);
    });
  });

  describe("createPinConfig", () => {
    it("should create pin config with default duration", () => {
      const config = createPinConfig(".test-element");

      expect(config.target).toBe(".test-element");
      expect(config.scrollTriggerVars?.pin).toBe(true);
      expect(config.scrollTriggerVars?.pinSpacing).toBe(true);
      expect(config.scrollTriggerVars?.end).toBe("100%");
    });

    it("should create pin config with custom duration", () => {
      const config = createPinConfig(".test-element", "200%");

      expect(config.scrollTriggerVars?.end).toBe("200%");
    });

    it("should accept numeric duration", () => {
      const config = createPinConfig(".test-element", 500);

      expect(config.scrollTriggerVars?.end).toBe(500);
    });
  });
});
