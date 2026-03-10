"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/**
 * Represents a single narrative section
 */
export interface NarrativeSection {
  /** Unique identifier for the section */
  id: string;
  /** Title of the section */
  title: string;
  /** Content/description of the section */
  content: ReactNode;
  /** Optional background color or gradient */
  backgroundColor?: string;
  /** Optional text alignment */
  textAlign?: "left" | "center" | "right";
}

/**
 * Props for ScrollNarrative component
 */
export interface ScrollNarrativeProps {
  /** Array of narrative sections to display */
  sections: NarrativeSection[];
  /** Height of each section (default: 100vh) */
  sectionHeight?: string;
  /** Enable progress indicator (default: true) */
  showProgress?: boolean;
  /** Custom class name for container */
  className?: string;
  /** Animation duration in seconds (default: 0.8) */
  animationDuration?: number;
  /** Threshold for section visibility (0-1, default: 0.5) */
  visibilityThreshold?: number;
}

/**
 * Animation variants for section entrance
 */
const sectionVariants = {
  initial: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -50,
    scale: 0.95,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

/**
 * Progress indicator component
 */
function ProgressIndicator({
  sections,
  currentSection,
  show,
}: {
  sections: NarrativeSection[];
  currentSection: number;
  show: boolean;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="fixed right-6 top-1/2 z-50 -translate-y-1/2"
        >
          <div className="flex flex-col items-center gap-3">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className="group flex items-center gap-3"
              >
                {/* Progress dot */}
                <motion.div
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    index === currentSection
                      ? "bg-primary scale-125"
                      : index < currentSection
                      ? "bg-primary/60"
                      : "bg-zinc-600"
                  }`}
                  whileHover={{ scale: 1.3 }}
                />
                
                {/* Section label (shown on hover) */}
                <div className="pointer-events-none absolute right-8 w-32 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <div className="rounded bg-zinc-900/90 px-3 py-1.5 text-sm text-white shadow-lg backdrop-blur-sm">
                    {section.title}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Progress line */}
            <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-zinc-700" />
            <motion.div
              className="absolute left-1/2 top-0 w-0.5 bg-primary -translate-x-1/2"
              style={{
                height: `${((currentSection + 1) / sections.length) * 100}%`,
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * ScrollNarrative Component
 * 
 * Creates a scroll-based narrative experience with animated sections
 * that transition in and out based on scroll position.
 * 
 * @example
 * ```tsx
 * const sections = [
 *   { id: "intro", title: "Introduction", content: <p>Welcome</p> },
 *   { id: "story", title: "Our Story", content: <p>Once upon a time...</p> },
 * ];
 * 
 * <ScrollNarrative sections={sections} />
 * ```
 */
export function ScrollNarrative({
  sections,
  sectionHeight = "100vh",
  showProgress = true,
  className = "",
  animationDuration = 0.8,
  visibilityThreshold = 0.5,
}: ScrollNarrativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { createAnimation } = useScrollAnimation();
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionVisibility, setSectionVisibility] = useState<boolean[]>(
    new Array(sections.length).fill(false)
  );

  /**
   * Track scroll position and update current section
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const scrollProgress = Math.abs(containerRect.top) / containerRect.height;
      const sectionIndex = Math.min(
        Math.floor(scrollProgress * sections.length),
        sections.length - 1
      );

      setCurrentSection(sectionIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections.length]);

  /**
   * Set up scroll-triggered animations for each section
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const animations: ReturnType<typeof createAnimation>[] = [];

    sections.forEach((_, index) => {
      const sectionElement = document.querySelector(`#section-${index}`);
      if (!sectionElement) return;

      const anim = createAnimation({
        target: sectionElement,
        animationVars: {
          opacity: 1,
          y: 0,
          scale: 1,
        },
        duration: animationDuration,
        ease: "power3.out",
        scrollTriggerVars: {
          trigger: sectionElement,
          start: `top ${100 - visibilityThreshold * 100}%`,
          end: `bottom ${visibilityThreshold * 100}%`,
          onEnter: () => {
            setSectionVisibility((prev) => {
              const next = [...prev];
              next[index] = true;
              return next;
            });
          },
          onLeave: () => {
            setSectionVisibility((prev) => {
              const next = [...prev];
              next[index] = false;
              return next;
            });
          },
          onEnterBack: () => {
            setSectionVisibility((prev) => {
              const next = [...prev];
              next[index] = true;
              return next;
            });
          },
          onLeaveBack: () => {
            setSectionVisibility((prev) => {
              const next = [...prev];
              next[index] = false;
              return next;
            });
          },
        },
      });

      animations.push(anim);
    });

    return () => {
      animations.forEach((anim) => anim.kill());
    };
  }, [sections, animationDuration, visibilityThreshold, createAnimation]);

  return (
    <div
      ref={containerRef}
      className={`scroll-narrative-container relative ${className}`}
    >
      {/* Progress Indicator */}
      <ProgressIndicator
        sections={sections}
        currentSection={currentSection}
        show={showProgress}
      />

      {/* Narrative Sections */}
      <div className="relative">
        {sections.map((section, index) => (
          <div
            key={section.id}
            id={`section-${index}`}
            className="relative flex items-center justify-center"
            style={{
              height: sectionHeight,
              backgroundColor: section.backgroundColor || "transparent",
            }}
          >
            <AnimatePresence mode="wait">
              {sectionVisibility[index] && (
                <motion.div
                  className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"
                  variants={sectionVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  style={{ textAlign: section.textAlign || "center" }}
                >
                  {/* Section Title */}
                  <motion.h2
                    className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    {section.title}
                  </motion.h2>

                  {/* Section Content */}
                  <motion.div
                    className="text-base text-zinc-300 sm:text-lg md:text-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    {section.content}
                  </motion.div>

                  {/* Section Number Indicator */}
                  <motion.div
                    className="mt-8 text-sm text-zinc-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                  >
                    {index + 1} / {sections.length}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Decorative elements */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint (only on first section) */}
      {currentSection === 0 && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-zinc-400"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm">Scroll to explore</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default ScrollNarrative;
