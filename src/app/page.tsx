import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <main className="bg-black">
      {/* Hero Section - Immersive 3D background with headline */}
      <Hero />

      {/* Features Section - Scroll-triggered reveal animations */}
      <Features />

      {/* CTA Section - Animated buttons and micro-interactions */}
      <CTA />
    </main>
  );
}
