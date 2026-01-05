"use client";

import { motion } from "framer-motion";

const clients = [
    "Indian Railways",
    "Geological Survey of India",
    "Indian Statistical Institute",
    "Ambuja Realty",
    "Department of Science & Technology",
    "Directorate of Census",
    "Biotronik India",
    "Chief Electoral Office",
    "Rainbow Financial Services"
];

export function LogoMarquee() {
    return (
        <section className="py-12 bg-bg-page border-b border-border-light overflow-hidden transition-colors duration-300">
            <div className="max-w-[1400px] mx-auto px-6 mb-8">
                <p className="text-xs font-mono uppercase tracking-widest text-text-secondary">Trusted By Industry Leaders</p>
            </div>

            <div className="flex w-full mask-gradient select-none">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="flex items-center gap-24 pr-24 whitespace-nowrap"
                >
                    {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
                        <span key={i} className="text-xl md:text-2xl font-bold text-text-secondary/50 font-sans tracking-tight hover:text-text-primary transition-colors cursor-default">
                            {client}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
