"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FileText, Zap, Globe, Shield, Coins, Server, Check } from "lucide-react";

const content = [
    {
        title: "Drowning in paper.",
        description: "Manual data entry is slow, error-prone, and expensive. Your team wastes hours searching for physical files.",
        visual: "chaos",
        icon: FileText
    },
    {
        title: "Digitize instantly.",
        description: "DareDocs processes thousands of documents in seconds. OCR, validation, and storage happen automatically.",
        visual: "order",
        icon: Zap
    },
    {
        title: "Scale without limits.",
        description: "Enterprise-grade infrastructure. Whether you process 100 or 10 million documents, we handle the load.",
        visual: "scale",
        icon: Globe
    }
];

export function ScrollSections() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={containerRef} className="relative bg-bg-void">
            {content.map((item, index) => (
                <div key={index} className="min-h-screen flex items-center justify-center sticky top-0 px-6 py-20 overflow-hidden bg-bg-void">

                    {/* Sticky Background Logic would go here if we wanted changing BG colors */}

                    <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">

                        {/* Text Narrative */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
                            className="max-w-md"
                        >
                            <div className="w-12 h-12 rounded-xl bg-bg-surface border border-border-dim flex items-center justify-center text-acid mb-8">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-6 leading-[1.05]">
                                {item.title}
                            </h2>
                            <p className="text-xl text-text-secondary leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>

                        {/* Visual Representation */}
                        <div className="relative h-[400px] md:h-[600px] w-full rounded-3xl bg-bg-surface border border-border-dim overflow-hidden shadow-2xl">
                            {item.visual === 'chaos' && <ChaosVisual />}
                            {item.visual === 'order' && <OrderVisual />}
                            {item.visual === 'scale' && <ScaleVisual />}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}

function ChaosVisual() {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Random scattered papers */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        rotate: [Math.random() * 40 - 20, Math.random() * 40 - 20],
                        y: [0, -10, 0]
                    }}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-48 h-64 bg-[#222] border border-[#333] rounded shadow-xl flex items-center justify-center"
                    style={{ left: `${30 + i * 5}%`, top: `${20 + i * 8}%`, zIndex: i }}
                >
                    <div className="w-24 h-1 bg-[#333] mb-2" />
                    <div className="w-16 h-1 bg-[#333]" />
                </motion.div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-surface to-transparent" />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
                <div className="text-red-500 font-mono font-bold">ERR_MANUAL_OVERLOAD</div>
            </div>
        </div>
    );
}

function OrderVisual() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-black/50">
            <div className="w-full max-w-sm space-y-3">
                {[1, 2, 3, 4].map((i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-acid/10 border border-acid/20"
                    >
                        <div className="w-6 h-6 rounded-full bg-acid flex items-center justify-center text-black text-xs font-bold">
                            <Check className="w-4 h-4" />
                        </div>
                        <div className="h-2 w-24 bg-acid/20 rounded" />
                        <div className="ml-auto text-acid font-mono text-xs">PROCESSED</div>
                    </motion.div>
                ))}
            </div>
            <div className="mt-8 px-4 py-2 bg-acid text-black font-bold font-mono rounded text-sm animate-pulse-acid">
                SYSTEM OPTIMIZED
            </div>
        </div>
    );
}

function ScaleVisual() {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-8">
                {[...Array(9)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
                        <Server className="w-8 h-8 text-text-secondary" />
                        <div className="w-1 h-1 rounded-full bg-acid" />
                    </div>
                ))}
            </div>
            {/* Simple Globe representation via CSS or just abstract connections */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#111_100%)]" />
            <div className="absolute bottom-12 text-center w-full">
                <div className="text-4xl font-bold text-white mb-2">10M+</div>
                <div className="text-text-secondary text-sm">Requests / Day</div>
            </div>
        </div>
    );
}
