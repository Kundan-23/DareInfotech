"use client";

import { useState, useRef, useEffect } from "react";
import { MoveHorizontal, FileText, CheckCircle2 } from "lucide-react";

export function ComparisonSection() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (event: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (!isDragging || !containerRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const clientX = 'touches' in event ? event.touches[0].clientX : (event as MouseEvent).clientX;

        // Calculate percentage (0-100)
        let x = clientX - containerRect.left;
        x = Math.max(0, Math.min(x, containerRect.width));
        const percentage = (x / containerRect.width) * 100;

        setSliderPosition(percentage);
    };

    useEffect(() => {
        const handleUp = () => setIsDragging(false);

        if (isDragging) {
            window.addEventListener('mouseup', handleUp);
            window.addEventListener('touchend', handleUp);
            window.addEventListener('mousemove', handleMove as any);
            window.addEventListener('touchmove', handleMove as any);
        }

        return () => {
            window.removeEventListener('mouseup', handleUp);
            window.removeEventListener('touchend', handleUp);
            window.removeEventListener('mousemove', handleMove as any);
            window.removeEventListener('touchmove', handleMove as any);
        };
    }, [isDragging]);

    return (
        <section className="py-32 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                    See the Transformation
                </h2>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Drag the slider to digitize the chaos.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-6">
                <div
                    ref={containerRef}
                    className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-gray-200 shadow-2xl"
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                >
                    {/* AFTER Image (Right - Digital Future) */}
                    <div className="absolute inset-0 bg-white flex items-center justify-center">
                        {/* Abstract Digital Dashboard UI */}
                        <div className="w-full h-full p-8 md:p-16 flex flex-col items-center justify-center bg-white relative">
                            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />

                            <div className="relative z-10 text-center">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-ramp-lime rounded-full mb-6 shadow-sm">
                                    <CheckCircle2 className="w-5 h-5 text-black" />
                                    <span className="font-bold text-black">System Optimized</span>
                                </div>
                                <h3 className="text-4xl md:text-6xl font-bold text-black mb-4">100% Digital</h3>
                                <p className="text-xl text-gray-500">Searchable. Secure. Instant.</p>
                            </div>

                            {/* Decorative Floating UI Elements */}
                            <div className="absolute top-1/4 left-1/4 p-4 bg-white rounded-xl shadow-lg border border-gray-100 animate-float">
                                <div className="h-2 w-24 bg-gray-200 rounded mb-2" />
                                <div className="h-2 w-16 bg-ramp-lime rounded" />
                            </div>
                            <div className="absolute bottom-1/4 right-1/4 p-4 bg-white rounded-xl shadow-lg border border-gray-100 animate-float" style={{ animationDelay: '1s' }}>
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 font-bold">A</div>
                                    <div className="space-y-1">
                                        <div className="h-2 w-20 bg-gray-200 rounded" />
                                        <div className="h-2 w-12 bg-gray-100 rounded" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* BEFORE Image (Left - Paper Chaos) - Clipped */}
                    <div
                        className="absolute inset-0 bg-gray-900 z-10 flex items-center justify-center"
                        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                        {/* Messy Paper Background Pattern */}
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay" />

                        <div className="text-center relative z-10 px-4">
                            <FileText className="w-24 h-24 text-gray-600 mx-auto mb-6 opacity-80" />
                            <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">Manual Chaos</h3>
                            <p className="text-xl text-gray-400">Lost files. Slow approvals. Risk.</p>
                        </div>

                        {/* Scattered Paper Elements */}
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-32 h-40 bg-white/5 border border-white/10 rounded"
                                style={{
                                    top: `${Math.random() * 80 + 10}%`,
                                    left: `${Math.random() * 80 + 10}%`,
                                    transform: `rotate(${Math.random() * 40 - 20}deg)`,
                                    zIndex: 0
                                }}
                            />
                        ))}
                    </div>

                    {/* Slider Handle */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl text-black border-[6px] border-gray-100 transform active:scale-95 transition-transform">
                            <MoveHorizontal className="w-8 h-8" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
