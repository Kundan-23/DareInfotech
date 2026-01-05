"use client";

import { motion } from "framer-motion";
import { FileText, Workflow, Cloud, Lock, Zap, BarChart3 } from "lucide-react";

const features = [
    {
        title: "Document Digitization",
        description: "AI-powered OCR converts physical documents to searchable digital files in seconds.",
        icon: FileText,
        span: "md:col-span-2 md:row-span-2",
        gradient: "from-purple/10 to-purple/5",
    },
    {
        title: "Automated Workflows",
        description: "Set up approval chains that route tasks automatically.",
        icon: Workflow,
        span: "md:col-span-1 md:row-span-1",
        gradient: "from-blue/10 to-blue/5",
    },
    {
        title: "Cloud Infrastructure",
        description: "Auto-scaling infrastructure that grows with your needs.",
        icon: Cloud,
        span: "md:col-span-1 md:row-span-1",
        gradient: "from-purple/10 to-blue/5",
    },
    {
        title: "Enterprise Security",
        description: "Zero-trust architecture with end-to-end encryption.",
        icon: Lock,
        span: "md:col-span-1 md:row-span-1",
        gradient: "from-blue/10 to-purple/5",
    },
    {
        title: "Real-time Analytics",
        description: "Track everything with live dashboards and insights.",
        icon: BarChart3,
        span: "md:col-span-2 md:row-span-1",
        gradient: "from-purple/10 to-blue/10",
    },
    {
        title: "Lightning Performance",
        description: "Sub-100ms response times guaranteed.",
        icon: Zap,
        span: "md:col-span-1 md:row-span-1",
        gradient: "from-purple/5 to-purple/10",
    },
];

export function FeaturesBento() {
    return (
        <section className="relative py-32 px-6 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full"
                    >
                        <Zap className="w-4 h-4 text-purple-light" />
                        <span className="text-sm font-medium text-white/70">Features</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold mb-6 text-white"
                    >
                        Everything you need,
                        <br />
                        <span className="gradient-text-purple">nothing you don't</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/60 max-w-2xl mx-auto"
                    >
                        Powerful features designed to transform how you work
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid md:grid-cols-3 md:grid-rows-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className={`group relative ${feature.span} glass rounded-3xl p-8 border border-white/10 hover:border-purple/30 transition-all duration-300 overflow-hidden`}
                        >
                            {/* Background Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Content */}
                            <div className="relative z-10">
                                {/* Icon */}
                                <motion.div
                                    whileHover={{ rotate: 5, scale: 1.1 }}
                                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-blue p-0.5 mb-6"
                                >
                                    <div className="w-full h-full bg-[#0a0a0a] rounded-2xl flex items-center justify-center">
                                        <feature.icon className="w-7 h-7 text-purple-light" />
                                    </div>
                                </motion.div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:gradient-text-purple transition-all">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-white/60 leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Hover Arrow */}
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    whileHover={{ opacity: 1, x: 0 }}
                                    className="absolute bottom-8 right-8 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <svg className="w-4 h-4 text-purple-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
