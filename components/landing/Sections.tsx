"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = value;
            const duration = 2000;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

// Product Showcase
export function ProductShowcase() {
    return (
        <section className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full">
                            <div className="w-2 h-2 bg-purple rounded-full animate-pulse" />
                            <span className="text-sm font-medium text-white/70">Live Dashboard</span>
                        </div>

                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Monitor everything
                            <br />
                            <span className="gradient-text-purple">in real-time</span>
                        </h2>

                        <p className="text-xl text-white/60 mb-8 leading-relaxed">
                            Get instant insights into your operations with beautiful dashboards that update live. No more waiting for reports.
                        </p>

                        <ul className="space-y-4 mb-8">
                            {[
                                "Real-time data synchronization",
                                "Customizable dashboards",
                                "Smart alerts and notifications",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/70">
                                    <div className="w-6 h-6 rounded-full bg-purple/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-purple" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="group inline-flex items-center gap-2 px-6 py-3 glass rounded-xl hover:bg-white/10 transition-colors text-white">
                            Explore features
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                    {/* Right: Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] glass rounded-3xl p-8 border border-white/10">
                            {/* Placeholder for product visual */}
                            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple/20 to-blue/20 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                                <div className="relative text-white/20 text-4xl font-bold">Dashboard Preview</div>
                            </div>
                        </div>

                        {/* Floating metric card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="absolute -bottom-6 -left-6 glass rounded-2xl p-6 border border-white/10"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple to-blue flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">+127%</div>
                                    <div className="text-sm text-white/50">Efficiency</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// Metrics Section
export function MetricsSection() {
    const metrics = [
        { icon: Users, value: 500, suffix: "+", label: "Active Companies" },
        { icon: Zap, value: 99, suffix: "%", label: "Uptime SLA" },
        { icon: TrendingUp, value: 10, suffix: "M+", label: "Documents Processed" },
    ];

    return (
        <section className="relative py-32 px-6 bg-[#111111]">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Trusted by teams <span className="gradient-text-purple">worldwide</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {metrics.map((metric, i) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass rounded-3xl p-8 border border-white/10 text-center hover:border-purple/30 transition-all card-hover"
                        >
                            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple to-blue p-0.5">
                                <div className="w-full h-full bg-[#111111] rounded-2xl flex items-center justify-center">
                                    <metric.icon className="w-8 h-8 text-purple-light" />
                                </div>
                            </div>
                            <div className="text-5xl font-bold gradient-text-purple mb-2">
                                <Counter value={metric.value} suffix={metric.suffix} />
                            </div>
                            <div className="text-white/60">{metric.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// CTA Section
export function CTASection() {
    return (
        <section className="relative py-32 px-6 bg-gradient-to-b from-[#111111] to-[#0a0a0a] overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Ready to <span className="gradient-text-purple">transform</span>
                        <br />your workflow?
                    </h2>
                    <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                        Join hundreds of companies already using our platform to work smarter, faster, and more efficiently.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="group px-8 py-4 gradient-purple-blue rounded-xl font-semibold text-white text-lg hover:scale-105 hover:shadow-2xl hover:shadow-purple/50 transition-all">
                            <span className="flex items-center gap-2">
                                Start free trial
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                        <button className="px-8 py-4 glass rounded-xl font-semibold text-white text-lg hover:bg-white/10 transition-all">
                            Schedule demo
                        </button>
                    </div>

                    <p className="text-sm text-white/40 mt-8">
                        No credit card required • 14-day free trial • Cancel anytime
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
