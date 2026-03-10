"use client";

import { motion } from "framer-motion";
import {
  fadeInBottomVariants,
  scaleUpVariants,
  staggerContainer,
  springTransition,
  bounceTransition,
} from "@/lib/animations";

/**
 * CTA (Call-to-Action) section component with engaging micro-interactions
 * Features animated buttons and gradient background
 */
export function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-900 to-black py-24 sm:py-32">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="absolute -left-1/4 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="absolute -right-1/4 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-secondary/20 blur-3xl"
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        {/* Headline */}
        <motion.h2
          variants={fadeInBottomVariants}
          className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl"
        >
          Ready to Get Started?
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={fadeInBottomVariants}
          className="mx-auto mb-8 max-w-2xl text-base text-zinc-300 sm:text-lg md:text-xl"
        >
          Join thousands of satisfied customers who have transformed their digital
          presence. Start your journey today.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={scaleUpVariants}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          {/* Primary Button */}
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={springTransition}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/50 sm:text-lg"
          >
            {/* Shine effect */}
            <motion.div
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            <span className="relative z-10">Start Free Trial</span>
          </motion.button>

          {/* Secondary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={springTransition}
            className="rounded-full border-2 border-zinc-700 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-zinc-500 hover:bg-zinc-800/50 sm:text-lg"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500 sm:gap-8 sm:text-base"
        >
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-green-500"
            >
              ✓
            </motion.span>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              className="text-green-500"
            >
              ✓
            </motion.span>
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              className="text-green-500"
            >
              ✓
            </motion.span>
            <span>Cancel anytime</span>
          </div>
        </motion.div>

        {/* Animated particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 100,
                x: Math.random() * 100 - 50 + "%",
              }}
              whileInView={{
                opacity: [0, 1, 0],
                y: -100,
              }}
              transition={{
                duration: 3,
                delay: i * 0.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              viewport={{ once: false }}
              className="absolute bottom-0 h-2 w-2 rounded-full bg-primary"
              style={{ left: `${20 + i * 15}%` }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
