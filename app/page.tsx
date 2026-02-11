"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import PorscheScrollCanvas from "@/components/PorscheScrollCanvas";
import PorscheExperience from "@/components/PorscheExperience";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-soft-pink min-h-screen selection:bg-luxury-pink selection:text-porsche-black">
      <Navbar />

      {/* Scrollytelling Section */}
      <section ref={containerRef} className="relative h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <PorscheScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={181}
            imageFolderPath="/images/porsche-911-sequence"
          />
          <PorscheExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Additional Content - Specs / Features / Footer */}
      <div className="relative z-20 bg-porsche-black text-soft-pink">

        {/* Specs Grid */}
        <section className="py-24 px-6 md:px-12 border-b border-deep-maroon/20">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-4xl md:text-6xl font-orbitron mb-16 text-luxury-pink">Technical Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h4 className="text-xl font-bold uppercase tracking-widest text-deep-maroon">Engine</h4>
                <p className="text-3xl font-orbitron">3.0L Twin-Turbo</p>
                <p className="text-white/60">Boxer 6-cylinder layout</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bold uppercase tracking-widest text-deep-maroon">Transmission</h4>
                <p className="text-3xl font-orbitron">8-Speed PDK</p>
                <p className="text-white/60">Porsche Doppelkupplung</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bold uppercase tracking-widest text-deep-maroon">Chassis</h4>
                <p className="text-3xl font-orbitron">PASM Sport</p>
                <p className="text-white/60">Active Suspension Management</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Statement */}
        <section className="py-32 px-6 md:px-12 bg-pattern-grid">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl md:text-5xl font-rajdhani leading-tight mb-8">
              "The 911 is the sum of its predecessors – and therefore a reflection of the future."
            </h3>
            <p className="text-deep-maroon uppercase tracking-widest font-bold">Ferry Porsche</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-deep-maroon/20 bg-black text-white/40 text-sm">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-orbitron text-white uppercase tracking-widest">Porsche</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-luxury-pink transition-colors">Legal</a>
              <a href="#" className="hover:text-luxury-pink transition-colors">Privacy</a>
              <a href="#" className="hover:text-luxury-pink transition-colors">Cookies</a>
            </div>
            <div>
              &copy; 2026 Porsche Cars North America, Inc.
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}
