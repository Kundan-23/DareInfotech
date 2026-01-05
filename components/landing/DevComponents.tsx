"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear_gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-acid/20 bg-acid/5 text-acid text-xs font-mono mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-acid"></span>
                        </span>
                        DAREDOCS V2.0 IS LIVE
                    </div>

                    <h1 className="text-6xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-[1.05]">
                        Automate your <br />
                        <span className="text-acid">infrastructure.</span>
                    </h1>

                    <p className="text-xl text-text-secondary mb-8 leading-relaxed text-balance">
                        Eliminate manual data entry and lengthy processes.
                        Turn your paper chaos into intelligent, searchable code.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-8 py-4 rounded-full bg-acid text-black font-bold hover:bg-white transition-colors flex items-center justify-center gap-2">
                            Start Saving <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-8 py-4 rounded-full border border-border-dim text-white font-medium hover:bg-white/5 transition-colors">
                            Book a Demo
                        </button>
                    </div>

                    <div className="mt-12 flex items-center gap-6 text-sm text-text-secondary">
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-acid" /> No Credit Card
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-acid" /> 14-Day Free Trial
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-acid" /> SOC2 Certified
                        </div>
                    </div>
                </div>

                {/* Live Efficiency Graph */}
                <div className="relative">
                    <div className="absolute inset-0 bg-acid/5 blur-3xl rounded-full opacity-20" />
                    <GraphVisual />
                </div>
            </div>
        </section>
    );
}

function GraphVisual() {
    const [savings, setSavings] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSavings(prev => (prev < 12500 ? prev + 150 : 12500));
        }, 20);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="rounded-2xl bg-bg-surface border border-border-dim p-8 relative shadow-2xl">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <div className="text-sm text-text-secondary uppercase tracking-wider font-mono mb-1">Estimated Monthly Savings</div>
                    <div className="text-4xl font-bold text-white font-mono">
                        ${savings.toLocaleString()}
                    </div>
                </div>
                <div className="px-3 py-1 rounded bg-acid/10 text-acid text-xs font-bold font-mono">
                    +450% ROI
                </div>
            </div>

            {/* Bars */}
            <div className="h-64 flex items-end gap-4">
                {/* Manual Bar */}
                <div className="w-full bg-[#222] rounded-t-lg relative group h-[30%]">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Manual</div>
                </div>

                {/* Automated Bar - Animated */}
                <motion.div
                    initial={{ height: "30%" }}
                    animate={{ height: "85%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full bg-acid rounded-t-lg relative group shadow-[0_0_30px_rgba(204,255,0,0.3)]"
                >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-acid font-bold opacity-0 group-hover:opacity-100 transition-opacity">DareDocs</div>
                </motion.div>
            </div>

            <div className="flex justify-between mt-4 border-t border-border-dim pt-4">
                <div className="text-xs text-text-secondary">Before</div>
                <div className="text-xs text-acid font-bold">After Automation</div>
            </div>
        </div>
    );
}
