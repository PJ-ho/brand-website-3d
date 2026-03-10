export { useModelLoader } from "./useModelLoader";
export type { UseModelLoaderResult, UseModelLoaderOptions } from "./useModelLoader";

export { useAnimation3D } from "./useAnimation3D";
export type {
  AnimationState,
  AnimationOptions,
  AnimationControls,
  UseAnimation3DResult,
  UseAnimation3DOptions,
} from "./useAnimation3D";

export { useScrollAnimation } from "./useScrollAnimation";
export type {
  ScrollAnimationConfig,
  ScrollAnimationInstance,
  UseScrollAnimationResult,
} from "./useScrollAnimation";
export {
  createFadeInConfig,
  createParallaxConfig,
  createPinConfig,
} from "./useScrollAnimation";

export { useSmoothScroll, useScrollToTopOnRouteChange } from "./useSmoothScroll";

export { useDeviceDetection, getRecommendedPerformanceSettings } from "./useDeviceDetection";
export type { DeviceCapabilities, DeviceType } from "./useDeviceDetection";
