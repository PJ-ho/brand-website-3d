"use client";

import { useGLTF as useDreiGLTF } from "@react-three/drei";
import { GLTF } from "three-stdlib";
import { useCallback, useMemo } from "react";

/**
 * Cache for loaded GLTF models
 * Prevents re-fetching the same model multiple times
 */
const modelCache = new Map<string, GLTF>();

/**
 * Hook result type for useModelLoader
 */
export interface UseModelLoaderResult<T extends GLTF = GLTF> {
  /** The loaded GLTF scene */
  scene: T["scene"] | null;
  /** Loading state */
  loading: boolean;
  /** Error if loading failed */
  error: Error | null;
  /** Nodes from the GLTF file */
  nodes: T extends { nodes: infer N } ? N : Record<string, unknown>;
  /** Materials from the GLTF file */
  materials: T extends { materials: infer M } ? M : Record<string, unknown>;
  /** Animations from the GLTF file */
  animations: T["animations"];
  /** Manually refetch the model */
  refetch: () => void;
}

/**
 * Options for useModelLoader hook
 */
export interface UseModelLoaderOptions {
  /** Enable model caching (default: true) */
  useCache?: boolean;
  /** Callback when model loads successfully */
  onLoad?: (gltf: GLTF) => void;
  /** Callback when model fails to load */
  onError?: (error: Error) => void;
}

/**
 * Custom hook for loading GLTF models with caching and error handling
 * Wraps @react-three/drei's useGLTF with additional features
 * 
 * @param url - URL or path to the GLTF model
 * @param options - Configuration options
 * @returns Model data and loading state
 * 
 * @example
 * ```tsx
 * const { scene, loading, error } = useModelLoader('/models/robot.gltf');
 * 
 * if (loading) return <LoadingSpinner />;
 * if (error) return <ErrorMessage error={error} />;
 * 
 * return <primitive object={scene} />;
 * ```
 */
export function useModelLoader<T extends GLTF = GLTF>(
  url: string,
  options: UseModelLoaderOptions = {}
): UseModelLoaderResult<T> {
  const { useCache = true, onLoad, onError } = options;

  // Check cache first
  const cachedModel = useCache ? modelCache.get(url) : null;

  // Load the model using drei's hook
  let gltf: T | null = null;
  let error: Error | null = null;
  
  try {
    gltf = useDreiGLTF(url) as unknown as T;
    
    // Cache the model if caching is enabled
    if (useCache && gltf && !cachedModel) {
      modelCache.set(url, gltf);
      
      // Call onLoad callback if provided
      if (onLoad) {
        onLoad(gltf);
      }
    }
  } catch (err) {
    error = err instanceof Error ? err : new Error(String(err));
    
    // Call onError callback if provided
    if (onError) {
      onError(error);
    }
  }

  // Use cached model or freshly loaded one
  const model = (cachedModel || gltf) as T | null;

  // Refetch function to clear cache and reload
  const refetch = useCallback(() => {
    modelCache.delete(url);
    useDreiGLTF.clear(url);
  }, [url]);

  // Return error state if no model
  if (error || !model) {
    return {
      scene: null,
      loading: false,
      error,
      nodes: {} as any,
      materials: {} as any,
      animations: [] as any,
      refetch,
    };
  }

  return {
    scene: model.scene,
    loading: false,
    error: null,
    nodes: (model as any).nodes || {},
    materials: (model as any).materials || {},
    animations: model.animations,
    refetch,
  };
}

/**
 * Preload a GLTF model before using it
 * Useful for loading models during initial page load
 * 
 * @param url - URL or path to the GLTF model
 * 
 * @example
 * ```tsx
 * // Preload model in component body
 * useModelLoader.preload('/models/robot.gltf');
 * 
 * // Later in the component
 * const { scene } = useModelLoader('/models/robot.gltf');
 * ```
 */
useModelLoader.preload = (url: string) => {
  useDreiGLTF.preload(url);
};

/**
 * Clear model from cache
 * 
 * @param url - URL or path to the GLTF model (optional, clears all if not provided)
 */
useModelLoader.clearCache = (url?: string) => {
  if (url) {
    modelCache.delete(url);
    useDreiGLTF.clear(url);
  } else {
    modelCache.clear();
    // Clear all cached models in drei
    modelCache.forEach((_, key) => {
      useDreiGLTF.clear(key);
    });
  }
};
