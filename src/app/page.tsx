"use client";

import PageTransition from "@/components/PageTransition";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <PageTransition>
      <main className="bg-black -mx-4">
        {/* Hero Section - Immersive 3D background with headline */}
        <Hero />

        {/* Features Section - Scroll-triggered reveal animations */}
        <Features />

        {/* CTA Section - Animated buttons and micro-interactions */}
        <CTA />
      </main>
    </PageTransition>
  );
}
