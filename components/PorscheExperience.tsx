"use client";

import { useMotionValueEvent, MotionValue } from "framer-motion";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { carData } from "@/data/carData";

interface PorscheExperienceProps {
    scrollYProgress: MotionValue<number>;
}

type Phase = "hero" | "design" | "performance";

export default function PorscheExperience({ scrollYProgress }: PorscheExperienceProps) {
    const [phase, setPhase] = useState<Phase>("hero");

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) {
            setPhase("hero");
        } else if (latest < 0.66) {
            setPhase("design");
        } else {
            setPhase("performance");
        }
    });

    const variants = {
        initial: { opacity: 0, y: 20, filter: "blur(10px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -20, filter: "blur(10px)" },
    };

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 md:p-16">
            {/* Top Left / Header Area - Contextual Info */}
            <div className="flex justify-between items-start">
                <motion.div
                    className="text-xs uppercase tracking-widest text-deep-maroon font-bold"
                    animate={{ opacity: phase === 'hero' ? 0 : 1 }}
                >
                    Chapter: {phase.toUpperCase()}
                </motion.div>
            </div>

            {/* Center Content Area */}
            <div className="flex-1 flex items-center justify-center relative">
                <AnimatePresence mode="wait">
                    {phase === "hero" && (
                        <motion.div
                            key="hero"
                            variants={variants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.8 }}
                            className="text-center"
                        >
                            <h1 className="text-6xl md:text-9xl font-bold font-orbitron text-porsche-black mb-4">
                                {carData.hero.title}
                            </h1>
                            <p className="text-xl md:text-2xl font-rajdhani text-deep-maroon uppercase tracking-widest mb-8">
                                {carData.hero.subtitle}
                            </p>
                            <button className="pointer-events-auto px-8 py-3 border border-deep-maroon text-deep-maroon uppercase tracking-widest hover:bg-deep-maroon hover:text-soft-pink transition-all duration-300">
                                {carData.hero.cta}
                            </button>
                        </motion.div>
                    )}

                    {phase === "design" && (
                        <motion.div
                            key="design"
                            variants={variants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.8 }}
                            className="max-w-2xl text-center md:text-left md:absolute md:left-0 top-1/2 -translate-y-1/2"
                        >
                            <h2 className="text-5xl md:text-7xl font-bold font-orbitron text-deep-maroon mb-6">
                                {carData.design.title}
                            </h2>
                            <p className="text-lg md:text-3xl font-rajdhani text-porsche-black leading-relaxed glass-panel p-6 rounded-lg backdrop-blur-sm">
                                “{carData.design.description}”
                            </p>
                        </motion.div>
                    )}

                    {phase === "performance" && (
                        <motion.div
                            key="performance"
                            variants={variants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.8 }}
                            className="w-full max-w-sm md:absolute md:right-0 top-1/2 -translate-y-1/2"
                        >
                            <h2 className="text-5xl md:text-7xl font-bold font-orbitron text-deep-maroon mb-8 text-right">
                                {carData.performance.title}
                            </h2>
                            <div className="space-y-4">
                                {carData.performance.specs.map((spec, index) => (
                                    <motion.div
                                        key={spec.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 + 0.3 }}
                                        className="flex justify-between items-center border-b border-deep-maroon/20 pb-2"
                                    >
                                        <span className="text-sm font-bold uppercase tracking-widest text-deep-maroon">
                                            {spec.label}
                                        </span>
                                        <span className="text-xl font-orbitron text-porsche-black">
                                            {spec.value}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Interface / Progress */}
            <div className="w-full relative h-1 bg-deep-maroon/10 mt-8">
                <motion.div
                    className="absolute left-0 top-0 bottom-0 bg-deep-maroon"
                    style={{ width: scrollYProgress as any }}
                // Type assertion handled by framer-motion typically but strict TS might complain if mapped incorrectly, 
                // usually scaleX is better for perf but width works for simple usage
                />
            </div>
        </div>
    );
}
