"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TrendingUp, Users, Zap } from "lucide-react";

// Parallax Section
export function ParallaxSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -300]);

    return (
        <section ref={ref} className="relative py-32 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-bold text-[#1A1A1A] mb-6">
                        Built for scale
                    </h2>
                    <p className="text-xl text-[#666]">
                        Enterprise-grade infrastructure that grows with you
                    </p>
                </div>

                <div className="relative h-[400px]">
                    {/* Layer 1 - Background */}
                    <motion.div
                        style={{ y: y1 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="w-full h-64 bg-gradient-to-r from-[#F5F5F5] via-[#E5E5E5] to-[#F5F5F5] rounded-3xl opacity-40" />
                    </motion.div>

                    {/* Layer 2 - Middle */}
                    <motion.div
                        style={{ y: y2 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="w-4/5 h-48 bg-gradient-to-r from-[#0066FF]/20 to-[#0066FF]/10 rounded-2xl" />
                    </motion.div>

                    {/* Layer 3 - Foreground */}
                    <motion.div
                        style={{ y: y3 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="bg-white card-shadow rounded-2xl p-8 max-w-md">
                            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">
                                99.9% Uptime SLA
                            </h3>
                            <p className="text-[#666]">
                                Trusted infrastructure with automatic scaling and failover
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// Horizontal Scroll Gallery
export function HorizontalGallery() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

    const cards = [
        { title: "Upload", desc: "Bulk document upload", icon: "📄" },
        { title: "Process", desc: "AI categorization", icon: "🤖" },
        { title: "Search", desc: "Instant retrieval", icon: "🔍" },
        { title: "Share", desc: "Secure collaboration", icon: "🔗" },
    ];

    return (
        <section ref={targetRef} className="relative h-[200vh] bg-[#FAFAFA]">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-6">
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            className="min-w-[400px] h-[500px] bg-white card-shadow rounded-3xl p-12 flex flex-col justify-center"
                        >
                            <div className="text-7xl mb-8">{card.icon}</div>
                            <h3 className="text-4xl font-bold text-[#1A1A1A] mb-4">{card.title}</h3>
                            <p className="text-xl text-[#666]">{card.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// Text Reveal
export function TextReveal() {
    const text = "Transform your business with cutting-edge technology";
    const words = text.split(" ");

    return (
        <section className="py-32 px-6 bg-white">
            <div className="max-w-5xl mx-auto text-center">
                <div className="text-5xl md:text-7xl font-bold text-[#1A1A1A] leading-tight">
                    {words.map((word, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="inline-block mr-4"
                        >
                            {word}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Animated Metrics
export function AnimatedMetrics() {
    const metrics = [
        { icon: Users, value: 500, suffix: "+", label: "Companies" },
        { icon: Zap, value: 99, suffix: "%", label: "Uptime" },
        { icon: TrendingUp, value: 10, suffix: "M+", label: "Documents" },
    ];

    return (
        <section className="py-32 px-6 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-12">
                    {metrics.map((metric, i) => (
                        <MetricCard key={i} metric={metric} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function MetricCard({ metric, index }: any) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = metric.value;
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
    }, [isInView, metric.value]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="text-center bg-white rounded-3xl p-12 card-shadow"
        >
            <div className="w-16 h-16 mx-auto mb-6 bg-[#0066FF] rounded-2xl flex items-center justify-center">
                <metric.icon className="w-8 h-8 text-white" />
            </div>
            <div className="text-6xl font-bold text-[#1A1A1A] mb-4">
                {count.toLocaleString()}{metric.suffix}
            </div>
            <div className="text-xl text-[#666]">{metric.label}</div>
        </motion.div>
    );
}

// Scroll Progress Indicator
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();

    return (
        <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-1 bg-[#0066FF] origin-left z-50"
        />
    );
}
