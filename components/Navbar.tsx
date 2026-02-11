"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500",
                isScrolled ? "bg-white/10 backdrop-blur-md border-b border-white/20" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="flex items-center gap-4">
                <Link href="/" className="text-2xl font-bold uppercase tracking-widest text-porsche-black font-orbitron hover:text-deep-maroon transition-colors">
                    PORSCHE
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <Link href="#" className="uppercase tracking-widest text-sm font-medium hover:text-deep-maroon transition-colors">
                    Models
                </Link>
                <Link href="#" className="uppercase tracking-widest text-sm font-medium hover:text-deep-maroon transition-colors">
                    Shopping Tools
                </Link>
                <Link href="#" className="uppercase tracking-widest text-sm font-medium hover:text-deep-maroon transition-colors">
                    Porsche Experience
                </Link>
            </div>

            <button className="px-6 py-2 border border-deep-maroon text-deep-maroon uppercase tracking-widest text-sm font-bold hover:bg-deep-maroon hover:text-soft-pink transition-all duration-300">
                Inquire
            </button>
        </motion.nav>
    );
}
