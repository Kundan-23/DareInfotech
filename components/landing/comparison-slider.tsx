"use client";

import { useState, useRef, useEffect } from "react";
import { Grid } from "@/components/ui/Grid";
import { MoveHorizontal } from "lucide-react";

export function ComparisonSlider() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (event: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (!isDragging || !containerRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const clientX = 'touches' in event ? event.touches[0].clientX : (event as MouseEvent).clientX;
        const x = Math.max(0, Math.min(clientX - containerRect.left, containerRect.width));
        const percentage = (x / containerRect.width) * 100;

        setSliderPosition(percentage);
    };

    useEffect(() => {
        const handleUp = () => setIsDragging(false);

        // Add global listeners for smoother dragging outside container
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
        <section className="py-24 bg-white">
            <Grid>
                <div className="col-span-4 md:col-span-12 text-center mb-16">
                    <h2 className="font-sans text-4xl md:text-5xl font-bold mb-4 text-slate-900">
                        See the Transformation
                    </h2>
                    <p className="text-lg text-slate-500">
                        Drag to digitize your workspace.
                    </p>
                </div>

                <div className="col-span-4 md:col-span-10 md:col-start-2">
                    <div
                        ref={containerRef}
                        className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl shadow-emerald-900/10 border border-slate-200"
                        onMouseDown={() => setIsDragging(true)}
                        onTouchStart={() => setIsDragging(true)}
                    >
                        {/* AFTER Image (Right Side - Green) */}
                        <div className="absolute inset-0 bg-brand-background flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="inline-block p-4 rounded-2xl bg-white shadow-xl mb-4">
                                    <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold text-2xl mx-auto mb-2">100%</div>
                                    <div className="text-sm font-bold text-slate-900">Digital Efficiency</div>
                                </div>
                                <h3 className="text-3xl font-bold text-brand-dark">The Future</h3>
                                <p className="text-brand-primary font-medium">Clean, Searchable, Automated.</p>
                            </div>
                            {/* Decorative Grid */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
                        </div>

                        {/* BEFORE Image (Left Side - B&W) - Clipped */}
                        <div
                            className="absolute inset-0 bg-slate-900 flex items-center justify-center border-r-4 border-white z-10"
                            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                        >
                            <div className="text-center p-8 opacity-60 grayscale filter">
                                <div className="text-8xl mb-4 text-white">🗄️</div>
                                <h3 className="text-3xl font-bold text-white">The Past</h3>
                                <p className="text-slate-300 font-medium">Cluttered, Slow, Manual.</p>
                            </div>
                            {/* Grain/Noise Overlay */}
                            <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />
                        </div>

                        {/* Slider Handle */}
                        <div
                            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                            style={{ left: `${sliderPosition}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl text-brand-primary border-4 border-brand-light">
                                <MoveHorizontal className="w-6 h-6" />
                            </div>
                        </div>

                    </div>
                </div>
            </Grid>
        </section>
    );
}
