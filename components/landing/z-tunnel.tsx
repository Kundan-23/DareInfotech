"use client";

import { motion } from "framer-motion";

export function ZTunnel() {
    return (
        <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-black perspective-1000">

            {/* 3D Grid Tunnel */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[200vw] h-[200vw] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear_gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:rotateX(60deg)_translateY(-20%)] animate-[float_10s_linear_infinite]" />
            </div>

            {/* Fog Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

            <div className="relative z-10 text-center px-6">
                <h2 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-8">
                    Ready to <span className="text-acid">Save?</span>
                </h2>
                <p className="text-xl text-text-secondary max-w-xl mx-auto mb-12">
                    Join the highest performing enterprises on the planet.
                </p>
                <button className="px-12 py-5 rounded-full bg-acid text-black text-xl font-bold hover:scale-105 transition-transform shadow-[0_0_50px_rgba(204,255,0,0.4)]">
                    Get Started Now
                </button>
            </div>
        </section>
    );
}
