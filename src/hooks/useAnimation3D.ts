"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import { AnimationClip, AnimationMixer, Object3D } from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Animation playback state
 */
export type AnimationState = "idle" | "playing" | "paused" | "stopped";

/**
 * Animation playback options
 */
export interface AnimationOptions {
  /** Whether to loop the animation (default: true) */
  loop?: boolean;
  /** Playback speed multiplier (default: 1) */
  speed?: number;
  /** Time scale for the animation (default: 1) */
  timeScale?: number;
  /** Weight for blending multiple animations (default: 1) */
  weight?: number;
  /** Start time offset in seconds (default: 0) */
  startTime?: number;
  /** Clamp animation to end when finished (default: false) */
  clampWhenFinished?: boolean;
}

/**
 * Animation control methods
 */
export interface AnimationControls {
  /** Start playing the animation */
  play: (options?: AnimationOptions) => void;
  /** Pause the animation */
  pause: () => void;
  /** Stop and reset the animation */
  stop: () => void;
  /** Reset animation to initial state */
  reset: () => void;
  /** Set playback speed */
  setSpeed: (speed: number) => void;
  /** Set animation weight (for blending) */
  setWeight: (weight: number) => void;
  /** Crossfade to another animation */
  crossFadeTo: (animationName: string, duration?: number) => void;
  /** Current animation state */
  state: AnimationState;
  /** Current playback speed */
  speed: number;
  /** Current weight */
  weight: number;
}

/**
 * Hook result for useAnimation3D
 */
export interface UseAnimation3DResult extends AnimationControls {
  /** The AnimationMixer instance */
  mixer: AnimationMixer | null;
  /** Available animation actions */
  actions: Map<string, ReturnType<AnimationMixer["clipAction"]>>;
  /** Current animation name */
  currentAnimation: string | null;
}

/**
 * Options for useAnimation3D hook
 */
export interface UseAnimation3DOptions {
  /** Animation clips to use */
  animations?: AnimationClip[];
  /** Root object for the animation mixer */
  root?: Object3D;
  /** Auto-play first animation on mount (default: false) */
  autoPlay?: boolean;
  /** Default animation options */
  defaultOptions?: AnimationOptions;
}

/**
 * Custom hook for managing 3D animations
 * Provides controls for play, pause, stop, and blending animations
 * 
 * @param options - Configuration options
 * @returns Animation controls and state
 * 
 * @example
 * ```tsx
 * const { scene, animations } = useModelLoader('/models/robot.gltf');
 * const { play, pause, stop, state } = useAnimation3D({ 
 *   animations, 
 *   root: scene,
 *   autoPlay: true 
 * });
 * 
 * // Later, control the animation
 * <button onClick={pause}>Pause</button>
 * <button onClick={() => play({ speed: 2 })}>Play Fast</button>
 * ```
 */
export function useAnimation3D(
  options: UseAnimation3DOptions = {}
): UseAnimation3DResult {
  const {
    animations = [],
    root,
    autoPlay = false,
    defaultOptions = {},
  } = options;

  const mixerRef = useRef<AnimationMixer | null>(null);
  const actionsRef = useRef<Map<string, ReturnType<AnimationMixer["clipAction"]>>>(
    new Map()
  );
  const [state, setState] = useState<AnimationState>("idle");
  const [speed, setSpeedState] = useState(defaultOptions.speed ?? 1);
  const [weight, setWeightState] = useState(defaultOptions.weight ?? 1);
  const [currentAnimation, setCurrentAnimation] = useState<string | null>(null);
  const currentActionRef = useRef<ReturnType<AnimationMixer["clipAction"]> | null>(
    null
  );
  
  // Track mixer in state for immediate access
  const [mixerState, setMixerState] = useState<AnimationMixer | null>(null);

  // Initialize mixer and actions
  useEffect(() => {
    if (!root || animations.length === 0) return;

    // Create mixer
    const mixer = new AnimationMixer(root);
    mixerRef.current = mixer;
    setMixerState(mixer);

    // Create actions for all animations
    animations.forEach((clip) => {
      const action = mixer.clipAction(clip);
      actionsRef.current.set(clip.name, action);
    });

    // Auto-play first animation if enabled
    if (autoPlay && animations.length > 0) {
      const firstClip = animations[0];
      const action = actionsRef.current.get(firstClip.name);
      if (action) {
        action.play();
        setCurrentAnimation(firstClip.name);
        currentActionRef.current = action;
        setState("playing");
      }
    }

    // Cleanup
    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
      }
      actionsRef.current.clear();
      setMixerState(null);
    };
  }, [root, animations, autoPlay]);

  // Update mixer on each frame
  useFrame((_, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
  });

  // Play animation
  const play = useCallback(
    (playOptions: AnimationOptions = {}) => {
      const options = { ...defaultOptions, ...playOptions };
      
      // If no current animation and animations exist, use first one
      if (!currentAnimation && animations.length > 0) {
        const firstAnimation = animations[0].name;
        const action = actionsRef.current.get(firstAnimation);
        if (action) {
          currentActionRef.current = action;
          setCurrentAnimation(firstAnimation);
        }
      }

      if (currentActionRef.current) {
        const action = currentActionRef.current;

        // Apply options
        if (options.loop !== undefined) {
          action.loop = options.loop ? 2201 : 2200; // LoopRepeat : LoopOnce
        }
        if (options.clampWhenFinished !== undefined) {
          action.clampWhenFinished = options.clampWhenFinished;
        }
        if (options.startTime !== undefined) {
          action.time = options.startTime;
        }
        if (options.timeScale !== undefined) {
          action.timeScale = options.timeScale;
        }
        if (options.weight !== undefined) {
          action.setEffectiveWeight(options.weight);
          setWeightState(options.weight);
        }

        action.setEffectiveTimeScale(options.speed ?? speed);
        action.reset().play();
        setState("playing");
      }
    },
    [defaultOptions, currentAnimation, animations, speed]
  );

  // Pause animation
  const pause = useCallback(() => {
    if (currentActionRef.current) {
      currentActionRef.current.paused = true;
      setState("paused");
    }
  }, []);

  // Stop animation
  const stop = useCallback(() => {
    if (currentActionRef.current) {
      currentActionRef.current.stop();
      setState("stopped");
    }
  }, []);

  // Reset animation
  const reset = useCallback(() => {
    if (currentActionRef.current) {
      currentActionRef.current.reset();
      setState("idle");
      setCurrentAnimation(null);
    }
  }, []);

  // Set speed
  const setSpeed = useCallback((newSpeed: number) => {
    setSpeedState(newSpeed);
    if (currentActionRef.current) {
      currentActionRef.current.setEffectiveTimeScale(newSpeed);
    }
  }, []);

  // Set weight
  const setWeight = useCallback((newWeight: number) => {
    setWeightState(newWeight);
    if (currentActionRef.current) {
      currentActionRef.current.setEffectiveWeight(newWeight);
    }
  }, []);

  // Crossfade to another animation
  const crossFadeTo = useCallback(
    (animationName: string, duration: number = 0.5) => {
      const targetAction = actionsRef.current.get(animationName);
      if (!targetAction || !currentActionRef.current || !mixerRef.current) return;

      targetAction.reset().play();
      targetAction.crossFadeFrom(currentActionRef.current, duration, true);
      currentActionRef.current = targetAction;
      setCurrentAnimation(animationName);
    },
    []
  );

  return {
    play,
    pause,
    stop,
    reset,
    setSpeed,
    setWeight,
    crossFadeTo,
    state,
    speed,
    weight,
    mixer: mixerState,
    actions: actionsRef.current,
    currentAnimation,
  };
}
