"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Server, Sparkles, Zap, Shield } from "lucide-react";

const services = [
    {
        title: "Software Development",
        description: "Enterprise-grade custom applications built with cutting-edge technology and scalable architecture.",
        icon: Code2,
        features: ["Cloud Native", "Microservices", "AI Integration"],
        gradient: "from-cyan via-blue to-purple",
        color: "cyan",
    },
    {
        title: "Web Development",
        description: "Stunning, performant websites that convert visitors into customers with modern UX/UI.",
        icon: Layout,
        features: ["Next-Gen Frameworks", "SEO Optimized", "Lightning Fast"],
        gradient: "from-purple via-pink to-purple",
        color: "purple",
    },
    {
        title: "IT Infrastructure",
        description: "Robust, secure infrastructure management with 24/7 monitoring and enterprise support.",
        icon: Server,
        features: ["99.9% Uptime", "Auto-Scaling", "Zero Trust Security"],
        gradient: "from-pink via-purple to-cyan",
        color: "pink",
    },
];

const benefits = [
    { icon: Sparkles, text: "Premium Quality" },
    { icon: Zap, text: "Lightning Fast" },
    { icon: Shield, text: "Enterprise Security" },
];

export function DevelopmentCards() {
    return (
        <section className="relative py-32 bg-gradient-to-b from-black to-gray-900 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-purple/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan/10 to-transparent rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass-premium rounded-full"
                    >
                        <Code2 className="w-4 h-4 text-purple" />
                        <span className="text-sm font-medium text-gray-400">Development Services</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
                    >
                        Engineering Excellence
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-3xl mx-auto mb-12"
                    >
                        From concept to deployment, we build digital products that users love and businesses depend on
                    </motion.p>

                    {/* Benefits */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-6"
                    >
                        {benefits.map((benefit, i) => (
                            <div key={i} className="flex items-center gap-2 px-4 py-2 glass-dark rounded-full">
                                <benefit.icon className="w-4 h-4 text-cyan" />
                                <span className="text-sm text-gray-300">{benefit.text}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Service Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="group relative"
                        >
                            {/* Animated Gradient Border */}
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.gradient} rounded-3xl opacity-0 group-hover:opacity-100 blur transition-all duration-500 group-hover:blur-xl`} />

                            {/* Card */}
                            <div className="relative h-full bg-black/90 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500">
                                {/* Icon */}
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} p-0.5 mb-6`}
                                >
                                    <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center">
                                        <service.icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                                    </div>
                                </motion.div>

                                {/* Content */}
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text transition-all">
                                    {service.title}
                                </h3>

                                <p className="text-gray-400 mb-8 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-gray-400">
                                            <div className={`w-1.5 h-1.5 rounded-full bg-${service.color}`} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <button className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r ${service.gradient} text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:shadow-2xl hover:shadow-${service.color}/50`}>
                                    Get Started
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <p className="text-gray-500 mb-6">
                        Used by <span className="text-white font-semibold">500+ companies</span> worldwide
                    </p>
                    <button className="px-8 py-4 glass-premium rounded-xl font-semibold text-white hover:bg-white/10 transition-all">
                        View All Services
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
