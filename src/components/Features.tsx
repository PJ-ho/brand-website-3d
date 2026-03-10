"use client";

import { useEffect, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description:
      "Optimized performance with cutting-edge technology stack. Your users get instant load times.",
  },
  {
    icon: "🎨",
    title: "Beautiful Design",
    description:
      "Stunning visual experiences crafted with attention to detail. Every pixel matters.",
  },
  {
    icon: "🔒",
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security built into every layer. Your data is always protected.",
  },
  {
    icon: "🚀",
    title: "Scalable",
    description:
      "Grows with your business from startup to enterprise. No limits on your success.",
  },
  {
    icon: "📱",
    title: "Responsive",
    description:
      "Perfect experience on every device. Desktop, tablet, or mobile - it just works.",
  },
  {
    icon: "🛠️",
    title: "Customizable",
    description:
      "Fully adaptable to your brand and needs. Make it uniquely yours.",
  },
];

/**
 * Features section component with scroll-triggered reveal animations
 * Uses GSAP ScrollTrigger for smooth entrance animations
 */
export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const { createAnimation, containerRef } = useScrollAnimation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Animate section title
    createAnimation({
      target: ".features-title",
      animationVars: {
        opacity: 1,
        y: 0,
        from: { opacity: 0, y: 40 },
      },
      duration: 0.8,
      ease: "power3.out",
      scrollTriggerVars: {
        trigger: ".features-title",
        start: "top 80%",
        once: true,
      },
    });

    // Animate section subtitle
    createAnimation({
      target: ".features-subtitle",
      animationVars: {
        opacity: 1,
        y: 0,
        from: { opacity: 0, y: 30 },
      },
      duration: 0.8,
      ease: "power3.out",
      scrollTriggerVars: {
        trigger: ".features-subtitle",
        start: "top 80%",
        once: true,
      },
    });

    // Animate each feature card with stagger
    const featureCards = document.querySelectorAll(".feature-card");
    featureCards.forEach((card, index) => {
      createAnimation({
        target: card as Element,
        animationVars: {
          opacity: 1,
          y: 0,
          from: { opacity: 0, y: 60 },
        },
        duration: 0.6,
        ease: "power3.out",
        scrollTriggerVars: {
          trigger: card as Element,
          start: "top 85%",
          once: true,
        },
      });
    });

    // Cleanup is handled by useScrollAnimation hook
  }, [createAnimation]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black py-24 sm:py-32"
    >
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="features-title mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl opacity-0">
            Why Choose Us
          </h2>
          <p className="features-subtitle mx-auto max-w-2xl text-base text-zinc-400 sm:text-lg md:text-xl opacity-0">
            Discover the features that make us stand out from the competition
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 sm:mt-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 opacity-0 transition-all duration-300 hover:border-primary/50 hover:bg-zinc-900 sm:p-8"
            >
              {/* Icon */}
              <div className="mb-4 text-4xl transition-transform duration-300 group-hover:scale-110 sm:text-5xl">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-zinc-400 sm:text-base">
                {feature.description}
              </p>

              {/* Hover indicator */}
              <div className="mt-4 h-1 w-0 rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>
    </section>
  );
}
