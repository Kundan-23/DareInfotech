"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Server } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col justify-between bg-bg-page border-b border-border-light overflow-hidden pt-32">

            {/* Background Grid - Engineering Paper Style */}
            <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    color: 'var(--text-primary)'
                }}
            />

            <div className="max-w-[1400px] mx-auto w-full px-6 grid grid-cols-12 gap-12 relative z-10 flex-grow">

                {/* Left: Typographic Power */}
                <div className="col-span-12 lg:col-span-7 flex flex-col justify-center py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-text-secondary mb-8"
                    >
                        <span className="w-2 h-2 bg-text-primary rounded-sm" />
                        <span>Dare Infotech Solutions</span>
                        <span className="h-px w-8 bg-border-light" />
                        <span>v4.0</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] md:leading-[0.95] tracking-tighter text-text-primary mb-6 md:mb-10"
                    >
                        Enterprise <br />
                        <span className="text-dare-green">Scale.</span> <br />
                        Automation.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xl text-text-secondary leading-relaxed max-w-lg mb-12 border-l-2 border-border-light pl-6"
                    >
                        We engineer the digital backbone for high-demand organizations.
                        Secure data compliance, automated workflows, and global infrastructure.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button className="flex items-center gap-4 py-4 px-8 bg-dare-green text-white text-sm font-semibold hover:bg-dare-dark-green transition-colors rounded-none">
                            <span>Explore Capabilities</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="flex items-center gap-4 py-4 px-8 border border-border-light text-text-primary text-sm font-semibold hover:bg-bg-surface transition-colors rounded-none">
                            <span>View Documentation</span>
                            <ChevronRight className="w-4 h-4 text-text-secondary" />
                        </button>
                    </motion.div>
                </div>

                {/* Right: Structural Visual (Abstract Server/Mesh) */}
                <div className="col-span-12 lg:col-span-5 relative hidden lg:block h-full min-h-[500px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="relative w-full h-full flex items-center justify-center"
                    >
                        {/* Abstract Main Block */}
                        <div className="relative w-full aspect-square bg-bg-surface border border-border-light overflow-hidden">
                            {/* Inner Grid Pattern */}
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-text-primary via-transparent to-transparent" />

                            {/* Floating "Server" Cards - Positioned relatively within this container */}
                            <div className="absolute top-[20%] right-[-5%] w-64 h-20 bg-bg-surface shadow-xl border border-border-light flex items-center px-6 gap-4 animate-float-slow z-20">
                                <Server className="w-6 h-6 text-text-primary" />
                                <div className="space-y-2">
                                    <div className="h-1.5 w-24 bg-border-light rounded-full" />
                                    <div className="h-1.5 w-16 bg-border-dark rounded-full" />
                                </div>
                            </div>

                            <div className="absolute bottom-[20%] left-[-5%] w-72 h-32 bg-text-primary text-bg-page shadow-2xl flex flex-col justify-center px-8 gap-4 animate-float-slower z-20">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono text-text-secondary">STATUS</span>
                                    <div className="w-2 h-2 rounded-full bg-dare-green animate-pulse" />
                                </div>
                                <div className="text-2xl font-bold tracking-tight text-bg-page">System Optimized</div>
                                <div className="h-px w-full bg-current opacity-20" />
                                <div className="text-xs font-mono text-text-secondary">99.99% Uptime</div>
                            </div>
                        </div>

                        {/* Decoration Elements */}
                        <div className="absolute -top-4 -right-4 w-32 h-32 border-t border-r border-border-light z-0" />
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b border-l border-border-light z-0" />

                    </motion.div>
                </div>
            </div>

            {/* Stats Footer - Now statically positioned in the flex container */}
            <div className="w-full border-t border-border-light bg-bg-page z-20 mt-12">
                <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border-light">
                    {[
                        { label: "Documents Processed", value: "10M+" },
                        { label: "Global Locations", value: "24" },
                        { label: "Enterprise Clients", value: "500+" },
                        { label: "Uptime SLA", value: "99.9%" },
                    ].map((stat, i) => (
                        <div key={i} className="py-6 px-6 border-b md:border-b-0 border-border-light">
                            <div className="text-2xl font-bold text-text-primary tracking-tight">{stat.value}</div>
                            <div className="text-xs text-text-secondary font-mono uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
