"use client";

/**
 * Basic lighting setup for 3D scenes
 * Includes ambient and directional lights
 */
export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
    </>
  );
}
