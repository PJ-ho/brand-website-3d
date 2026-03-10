"use client";

import PageTransition from "@/components/PageTransition";
import { ScrollNarrative, NarrativeSection } from "@/components/ScrollNarrative";

/**
 * About page with scroll narrative sections
 * Features: Mission, Vision, Team, Values
 */
export default function AboutPage() {
  const sections: NarrativeSection[] = [
    {
      id: "mission",
      title: "Our Mission",
      content: (
        <div className="space-y-6">
          <p className="text-xl leading-relaxed">
            We believe in the power of innovation to transform the way people experience technology.
            Our mission is to create products that seamlessly blend cutting-edge design with 
            exceptional functionality.
          </p>
          <p className="text-lg leading-relaxed text-zinc-400">
            Every product we create is a testament to our commitment to excellence, 
            pushing the boundaries of what&apos;s possible while remaining accessible to everyone.
          </p>
        </div>
      ),
      backgroundColor: "transparent",
      textAlign: "center",
    },
    {
      id: "vision",
      title: "Our Vision",
      content: (
        <div className="space-y-6">
          <p className="text-xl leading-relaxed">
            We envision a world where technology enhances human potential without 
            complicating life. A future where beautiful design and powerful 
            functionality are not mutually exclusive.
          </p>
          <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="mb-2 text-lg font-semibold text-primary">Innovation</h3>
              <p className="text-sm text-zinc-400">
                Constantly pushing boundaries to create breakthrough solutions
              </p>
            </div>
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="mb-2 text-lg font-semibold text-secondary">Simplicity</h3>
              <p className="text-sm text-zinc-400">
                Making complex technology accessible and intuitive
              </p>
            </div>
            <div className="rounded-lg bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="mb-2 text-lg font-semibold text-accent">Impact</h3>
              <p className="text-sm text-zinc-400">
                Creating meaningful change in people&apos;s lives
              </p>
            </div>
          </div>
        </div>
      ),
      backgroundColor: "transparent",
      textAlign: "center",
    },
    {
      id: "team",
      title: "Our Team",
      content: (
        <div className="space-y-8">
          <p className="text-xl leading-relaxed">
            We&apos;re a diverse team of dreamers, designers, and developers united by 
            a shared passion for creating exceptional products.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group text-center">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary opacity-80 transition-opacity group-hover:opacity-100" />
              <h3 className="text-lg font-semibold">Sarah Chen</h3>
              <p className="text-sm text-zinc-400">CEO & Co-founder</p>
            </div>
            <div className="group text-center">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-secondary to-accent opacity-80 transition-opacity group-hover:opacity-100" />
              <h3 className="text-lg font-semibold">Marcus Johnson</h3>
              <p className="text-sm text-zinc-400">CTO & Co-founder</p>
            </div>
            <div className="group text-center">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-accent to-primary opacity-80 transition-opacity group-hover:opacity-100" />
              <h3 className="text-lg font-semibold">Emily Rodriguez</h3>
              <p className="text-sm text-zinc-400">Head of Design</p>
            </div>
            <div className="group text-center">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/60 to-secondary/60 opacity-80 transition-opacity group-hover:opacity-100" />
              <h3 className="text-lg font-semibold">David Kim</h3>
              <p className="text-sm text-zinc-400">Lead Engineer</p>
            </div>
          </div>
          <p className="text-center text-sm text-zinc-500">
            ...and 50+ talented individuals across the globe
          </p>
        </div>
      ),
      backgroundColor: "transparent",
      textAlign: "center",
    },
    {
      id: "values",
      title: "Our Values",
      content: (
        <div className="space-y-8">
          <p className="text-xl leading-relaxed">
            Our core values guide every decision we make and every product we create.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-4 text-3xl">🎯</div>
              <h3 className="mb-2 text-xl font-semibold">Excellence</h3>
              <p className="text-zinc-400">
                We strive for excellence in everything we do, never settling for 
                &quot;good enough&quot; when &quot;exceptional&quot; is within reach.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-4 text-3xl">🤝</div>
              <h3 className="mb-2 text-xl font-semibold">Collaboration</h3>
              <p className="text-zinc-400">
                We believe the best ideas emerge from diverse perspectives working 
                together toward a common goal.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-4 text-3xl">💡</div>
              <h3 className="mb-2 text-xl font-semibold">Innovation</h3>
              <p className="text-zinc-400">
                We embrace experimentation and view failures as stepping stones 
                to breakthrough discoveries.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-4 text-3xl">🌍</div>
              <h3 className="mb-2 text-xl font-semibold">Responsibility</h3>
              <p className="text-zinc-400">
                We&apos;re committed to sustainable practices and creating positive 
                impact for our community and planet.
              </p>
            </div>
          </div>
        </div>
      ),
      backgroundColor: "transparent",
      textAlign: "center",
    },
  ];

  return (
    <PageTransition>
      <main className="min-h-screen bg-black -mx-4">
        <ScrollNarrative
          sections={sections}
          sectionHeight="100vh"
          showProgress={true}
          animationDuration={0.8}
          visibilityThreshold={0.5}
        />
      </main>
    </PageTransition>
  );
}
