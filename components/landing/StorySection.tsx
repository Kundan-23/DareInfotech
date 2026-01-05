"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function StorySection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
    const y = useTransform(scrollYProgress, [0.2, 0.4], [50, 0]);

    return (
        <section ref={containerRef} className="py-32 bg-white relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <motion.div style={{ opacity, y }}>
                    <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-12 text-black tracking-tight">
                        <span className="text-gray-300 block mb-4">The average enterprise wastes</span>
                        <span className="bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
                            30% of its potential on<br />manual processes.
                        </span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 text-left mt-24">
                        <div className="space-y-6">
                            <h3 className="text-2xl font-semibold text-black">The Paper Trap</h3>
                            <p className="text-lg text-gray-500 leading-relaxed">
                                Physical files get lost. Manual data entry creates errors. Approval chains get stuck on someone's desk. In a fast-paced world, paper is the anchor slowing your business down.
                            </p>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-2xl font-semibold text-ramp-lime text-black">The Digital Leap</h3>
                            <p className="text-lg text-gray-500 leading-relaxed">
                                Imagine a workspace where every document is searchable, every workflow is automated, and your team can focus on strategy instead of administration. That's the Dare Infotech promise.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gray-50 rounded-full blur-3xl -z-10" />
        </section>
    );
}
