"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Animation configuration for scroll-based animations
 */
export interface ScrollAnimationConfig {
  /** Target element(s) to animate - selector string or element */
  target: string | Element | Element[] | null;
  /** GSAP animation properties (e.g., { opacity: 0, y: 100 }) */
  animationVars?: gsap.TweenVars;
  /** ScrollTrigger configuration */
  scrollTriggerVars?: ScrollTrigger.Vars;
  /** Duration of the animation in seconds */
  duration?: number;
  /** Easing function */
  ease?: string;
}

/**
 * Scroll animation instance returned by the hook
 */
export interface ScrollAnimationInstance {
  /** The GSAP tween instance */
  tween: gsap.core.Tween | null;
  /** The ScrollTrigger instance */
  scrollTrigger: ScrollTrigger | null;
  /** Refresh the ScrollTrigger (recalculate positions) */
  refresh: () => void;
  /** Kill the animation and ScrollTrigger */
  kill: () => void;
  /** Pause the animation */
  pause: () => void;
  /** Resume the animation */
  resume: () => void;
}

/**
 * Hook return type
 */
export interface UseScrollAnimationResult {
  /** Create a scroll-based animation */
  createAnimation: (config: ScrollAnimationConfig) => ScrollAnimationInstance;
  /** Refresh all ScrollTriggers */
  refreshAll: () => void;
  /** Kill all ScrollTriggers */
  killAll: () => void;
  /** Reference to attach to container element */
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Custom hook for GSAP scroll-based animations with ScrollTrigger
 * Provides SSR-safe scroll animation control
 * 
 * @returns Animation control functions and container ref
 * 
 * @example
 * ```tsx
 * const { createAnimation, containerRef } = useScrollAnimation();
 * 
 * useEffect(() => {
 *   const anim = createAnimation({
 *     target: ".my-element",
 *     animationVars: { opacity: 0, y: 100 },
 *     scrollTriggerVars: {
 *       start: "top center",
 *       end: "bottom center",
 *       scrub: 1
 *     }
 *   });
 * 
 *   return () => anim.kill();
 * }, []);
 * 
 * return <div ref={containerRef}>...</div>;
 * ```
 */
export function useScrollAnimation(): UseScrollAnimationResult {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationsRef = useRef<ScrollAnimationInstance[]>([]);

  /**
   * Create a scroll-based animation
   */
  const createAnimation = useCallback(
    (config: ScrollAnimationConfig): ScrollAnimationInstance => {
      // Return dummy object during SSR
      if (typeof window === "undefined") {
        return {
          tween: null,
          scrollTrigger: null,
          refresh: () => {},
          kill: () => {},
          pause: () => {},
          resume: () => {},
        };
      }

      const {
        target,
        animationVars = {},
        scrollTriggerVars = {},
        duration = 1,
        ease = "power2.out",
      } = config;

      // Build the animation
      const tween = gsap.to(target, {
        ...animationVars,
        duration,
        ease,
        scrollTrigger: {
          trigger: target,
          ...scrollTriggerVars,
        },
      });

      // Get the ScrollTrigger instance
      const scrollTrigger = ScrollTrigger.getAll().find(
        (st) => st.vars.trigger === target
      ) || null;

      const instance: ScrollAnimationInstance = {
        tween,
        scrollTrigger,
        refresh: () => {
          scrollTrigger?.refresh();
        },
        kill: () => {
          tween?.kill();
          scrollTrigger?.kill();
        },
        pause: () => {
          tween?.pause();
        },
        resume: () => {
          tween?.resume();
        },
      };

      // Track the animation
      animationsRef.current.push(instance);

      return instance;
    },
    []
  );

  /**
   * Refresh all ScrollTriggers
   */
  const refreshAll = useCallback(() => {
    if (typeof window !== "undefined") {
      ScrollTrigger.refresh();
    }
  }, []);

  /**
   * Kill all tracked ScrollTriggers
   */
  const killAll = useCallback(() => {
    animationsRef.current.forEach((anim) => anim.kill());
    animationsRef.current = [];
  }, []);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      killAll();
    };
  }, [killAll]);

  return {
    createAnimation,
    refreshAll,
    killAll,
    containerRef,
  };
}

/**
 * Utility to create a simple fade-in animation on scroll
 */
export function createFadeInConfig(
  target: string | Element,
  options: {
    y?: number;
    duration?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  } = {}
): ScrollAnimationConfig {
  const {
    y = 50,
    duration = 1,
    start = "top 80%",
    end = "bottom 20%",
    scrub = false,
  } = options;

  return {
    target,
    animationVars: {
      opacity: 1,
      y: 0,
      from: { opacity: 0, y },
    },
    duration,
    scrollTriggerVars: {
      start,
      end,
      scrub,
    },
  };
}

/**
 * Utility to create a parallax effect
 */
export function createParallaxConfig(
  target: string | Element,
  speed: number = 0.5
): ScrollAnimationConfig {
  return {
    target,
    animationVars: {
      y: () => window.innerHeight * speed,
      ease: "none",
    },
    scrollTriggerVars: {
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  };
}

/**
 * Utility to create a pin animation (element stays fixed during scroll)
 */
export function createPinConfig(
  target: string | Element,
  duration: string | number = "100%"
): ScrollAnimationConfig {
  return {
    target,
    animationVars: {},
    scrollTriggerVars: {
      pin: true,
      pinSpacing: true,
      end: duration,
    },
  };
}
