"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FileText, Zap, Server, ArrowRight, Check } from "lucide-react";

interface ProductShowcaseProps {
    number: string;
    title: string;
    problem: string;
    solution: string;
    benefits: string[];
    stats: { label: string; value: string }[];
    reverse?: boolean;
}

function ProductShowcase({ number, title, problem, solution, benefits, stats, reverse = false }: ProductShowcaseProps) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);
    const y = useTransform(scrollYProgress, [0, 0.2], [60, 0]);

    return (
        <motion.section
            ref={containerRef}
            style={{ opacity }}
            className="relative py-40 px-6"
        >
            <div className="max-w-7xl mx-auto">
                <div className={`grid lg:grid-cols-2 gap-24 items-center ${reverse ? 'lg:grid-flow-dense' : ''}`}>
                    {/* Content Side */}
                    <motion.div style={{ y }} className={reverse ? 'lg:col-start-2' : ''}>
                        {/* Number */}
                        <div className="text-white/20 text-lg font-mono mb-6">{number}</div>

                        {/* Title */}
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                            {title}
                        </h2>

                        {/* Problem */}
                        <p className="text-2xl text-white/40 mb-6 leading-relaxed font-light">
                            {problem}
                        </p>

                        {/* Solution */}
                        <p className="text-xl text-white/80 mb-12 leading-relaxed">
                            {solution}
                        </p>

                        {/* Benefits */}
                        <div className="space-y-4 mb-12">
                            {benefits.map((benefit, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <Check className="w-6 h-6 text-[#0066FF] mt-1 flex-shrink-0" />
                                    <span className="text-lg text-white/70">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-8 mb-8">
                            {stats.map((stat, i) => (
                                <div key={i}>
                                    <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                                    <div className="text-sm text-white/50 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                            <span className="text-lg">Learn more</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                    {/* Visual Side */}
                    <motion.div
                        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
                        className={`relative ${reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                    >
                        {/* Product Visual Placeholder - Replace with actual product screenshots */}
                        <div className="aspect-[4/3] bg-white/[0.02] border border-white/[0.08] rounded-2xl overflow-hidden relative">
                            {/* Minimal grid pattern */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

                            {/* Placeholder content - replace with actual UI mockup */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-white/10 text-6xl font-bold">Product Visual</div>
                            </div>
                        </div>

                        {/* Floating stat card */}
                        <div className="absolute -bottom-8 -right-8 bg-black border border-white/[0.12] rounded-xl p-6 backdrop-blur-sm">
                            <div className="text-3xl font-bold text-[#0066FF] mb-1">98%</div>
                            <div className="text-sm text-white/50">Efficiency Gain</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}

export function ProductShowcases() {
    return (
        <div className="bg-black">
            {/* Product 1: Document Digitization */}
            <ProductShowcase
                number="01"
                title="Eliminate paper, forever"
                problem="Physical documents slow everything down. Storage costs pile up. Finding what you need takes hours."
                solution="Our document digitization platform converts, indexes, and organizes your entire archive. Search thousands of documents in seconds."
                benefits={[
                    "AI-powered OCR for perfect text recognition",
                    "Intelligent categorization and tagging",
                    "Enterprise-grade security and compliance",
                    "Instant search across all documents"
                ]}
                stats={[
                    { label: "Processing Time", value: "< 2 min" },
                    { label: "Accuracy Rate", value: "99.8%" }
                ]}
            />

            {/* Divider */}
            <div className="h-px bg-white/[0.05] max-w-7xl mx-auto" />

            {/* Product 2: Workflow Automation */}
            <ProductShowcase
                number="02"
                title="Automate the mundane"
                problem="Manual approvals create bottlenecks. Tasks fall through cracks. Teams waste time on repetitive work."
                solution="Build intelligent workflows that route tasks automatically, enforce business rules, and keep everything moving without human intervention."
                benefits={[
                    "Visual workflow builder - no code required",
                    "Smart routing based on business rules",
                    "Real-time notifications and tracking",
                    "Integration with existing tools"
                ]}
                stats={[
                    { label: "Time Saved", value: "40 hrs/mo" },
                    { label: "Error Reduction", value: "95%" }
                ]}
                reverse
            />

            {/* Divider */}
            <div className="h-px bg-white/[0.05] max-w-7xl mx-auto" />

            {/* Product 3: Infrastructure */}
            <ProductShowcase
                number="03"
                title="Infrastructure that scales"
                problem="Systems crash when you need them most. Scaling is expensive and complicated. Security keeps you up at night."
                solution="Enterprise infrastructure that handles millions of requests, scales automatically, and stays secure without constant oversight."
                benefits={[
                    "Auto-scaling to handle any load",
                    "99.9% uptime SLA with redundancy",
                    "Built-in monitoring and alerts",
                    "Zero-trust security architecture"
                ]}
                stats={[
                    { label: "Uptime", value: "99.9%" },
                    { label: "Response Time", value: "< 100ms" }
                ]}
            />
        </div>
    );
}
