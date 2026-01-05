"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Grid } from "@/components/ui/Grid";
import { cn } from "@/lib/utils";
import { Scan, Search, Workflow } from "lucide-react";

const features = [
    {
        id: "01",
        title: "Ingest",
        desc: "AI-powered OCR scans physical docs at 300 pages/min. Automatically recognize formatting, tables, and handwritten notes.",
        icon: Scan,
        color: "bg-blue-100/50",
    },
    {
        id: "02",
        title: "Index",
        desc: "Auto-tagging creates a searchable database instantly. Find any document from the last 10 years in milliseconds.",
        icon: Search,
        color: "bg-purple-100/50",
    },
    {
        id: "03",
        title: "Automate",
        desc: "Trigger approval workflows based on document content. Route invoices to finance and contracts to legal automatically.",
        icon: Workflow,
        color: "bg-orange-100/50",
    },
];

function FeatureStep({
    feature,
    index,
    setInView
}: {
    feature: typeof features[0],
    index: number,
    setInView: (i: number) => void
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

    useEffect(() => {
        if (isInView) setInView(index);
    }, [isInView, index, setInView]);

    return (
        <div ref={ref} className="min-h-screen flex items-center py-20">
            <div className="max-w-md">
                <span className="font-mono text-accent-red mb-4 block text-sm">
                    {feature.id}
                </span>
                <h3 className="font-serif text-4xl mb-6">{feature.title}</h3>
                <p className="text-lg text-ink/70 leading-relaxed font-medium">
                    {feature.desc}
                </p>
            </div>
        </div>
    );
}

export function FeatureSection() {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section className="relative bg-white py-20">
            <Grid>
                {/* Left Column: Scrollable Text */}
                <div className="col-span-4 md:col-span-5 relative z-10">
                    {features.map((feature, i) => (
                        <FeatureStep
                            key={feature.id}
                            feature={feature}
                            index={i}
                            setInView={setActiveFeature}
                        />
                    ))}
                </div>

                {/* Right Column: Sticky Visual */}
                <div className="col-span-4 md:col-span-6 md:col-start-7 hidden md:block">
                    <div className="sticky top-0 h-screen flex items-center">
                        <div className="w-full aspect-square relative rounded-3xl overflow-hidden border border-subtle-border bg-zinc-50 p-8 shadow-sm">
                            <motion.div
                                key={activeFeature}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className={cn(
                                    "w-full h-full rounded-2xl flex items-center justify-center border border-black/5",
                                    features[activeFeature].color
                                )}
                            >
                                {/* Render the specific UI/Icon for the feature */}
                                <div className="text-center">
                                    {/* Dynamic Icon */}
                                    {(() => {
                                        const Icon = features[activeFeature].icon;
                                        return <Icon strokeWidth={1} className="w-32 h-32 text-ink/80 mx-auto mb-6" />;
                                    })()}
                                    <div className="inline-block px-4 py-2 bg-white rounded-full text-sm font-medium shadow-sm border border-black/5">
                                        System Status: Active
                                    </div>
                                </div>

                                {/* Abstract UI Lines decoration */}
                                <div className="absolute inset-x-8 bottom-8 space-y-2 opacity-30">
                                    <div className="h-2 w-full bg-ink rounded-full" />
                                    <div className="h-2 w-2/3 bg-ink rounded-full" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </Grid>
        </section>
    );
}
