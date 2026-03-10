"use client";

import { Suspense, useMemo } from "react";
import { motion } from "framer-motion";
import { ThreeCanvas } from "./ThreeCanvas";
import { ParticleField } from "./HeroBackground";
import {
  fadeInBottomVariants,
  scaleUpVariants,
  staggerContainer,
  springTransition,
} from "@/lib/animations";
import { useDeviceDetection, getRecommendedPerformanceSettings } from "@/hooks/useDeviceDetection";

/**
 * Hero section component with immersive 3D background
 * Features animated particles, headline, and CTA button
 * 
 * Automatically optimizes for mobile devices:
 * - Reduces pixel ratio on mobile
 * - Disables antialiasing on mobile and low-end devices
 * - Reduces particle count for better performance
 */
export function Hero() {
  // Detect device capabilities
  const deviceCapabilities = useDeviceDetection();
  
  // Get performance settings
  const performanceSettings = useMemo(() => {
    return getRecommendedPerformanceSettings(deviceCapabilities);
  }, [deviceCapabilities]);
  
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <ThreeCanvas 
          className="h-full w-full"
          dpr={[1, performanceSettings.pixelRatio]}
          gl={{ 
            antialias: performanceSettings.enableAntialias,
            alpha: true 
          }}
        >
          <Suspense fallback={null}>
            <ParticleField 
              count={5000} 
              size={0.015} 
              color="#6366f1"
              autoOptimize // Enable auto-optimization
            />
          </Suspense>
        </ThreeCanvas>
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-4xl text-center"
        >
          {/* Headline */}
          <motion.h1
            variants={fadeInBottomVariants}
            className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block">Transform Your</span>
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Digital Experience
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInBottomVariants}
            className="mx-auto mb-8 max-w-2xl text-base text-zinc-300 sm:text-lg md:text-xl"
          >
            Create stunning, immersive web experiences with cutting-edge 3D technology
            and fluid animations that captivate your audience.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={scaleUpVariants}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={springTransition}
              className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/50 transition-shadow hover:shadow-xl hover:shadow-primary/60 sm:text-lg"
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-zinc-400">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-6 w-4 rounded-full border-2 border-zinc-400 p-1"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
