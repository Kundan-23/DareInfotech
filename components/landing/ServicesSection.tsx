"use client";

import { ArrowUpRight } from "lucide-react";

const capabilities = [
    {
        category: "Digitization & Data",
        description: "High-volume document processing and archival infrastructure.",
        services: [
            "Enterprise Scanning & OCR",
            "Physical Record Archiving",
            "Legacy Data Migration",
            "Automated Form Processing"
        ]
    },
    {
        category: "Software Engineering",
        description: "Bespoke application development for complex requirements.",
        services: [
            "Custom .NET/PHP Development",
            "SaaS Platform Architecture",
            "Mobile Application Ecosystems",
            "API Integration Middleware"
        ]
    },
    {
        category: "Managed Infrastructure",
        description: "24/7 reliability for critical business operations.",
        services: [
            "Cloud & Hybrid Hosting",
            "On-Premise Server Management",
            "Technical Staff Augmentation",
            "Disaster Recovery Planning"
        ]
    }
];

export function ServicesSection() {
    return (
        <section className="py-32 bg-white border-t border-gray-100">
            <div className="max-w-[1400px] mx-auto px-6">

                <div className="grid grid-cols-12 gap-y-16 lg:gap-x-12">
                    {/* Header */}
                    <div className="col-span-12 lg:col-span-4">
                        <h2 className="text-4xl font-bold tracking-tight text-black mb-6">Capabilities</h2>
                        <p className="text-lg text-gray-500 max-w-sm">
                            Our expertise spans the entire digital lifecycle, from raw data ingestion to user-centric application delivery.
                        </p>
                    </div>

                    {/* Matrix */}
                    <div className="col-span-12 lg:col-span-8">
                        <div className="border-t border-gray-200">
                            {capabilities.map((cap, idx) => (
                                <div key={idx} className="group py-12 border-b border-gray-200 grid md:grid-cols-2 gap-8 transition-colors hover:bg-gray-50/50">

                                    {/* Category Info */}
                                    <div>
                                        <h3 className="text-xl font-semibold text-black mb-2">{cap.category}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{cap.description}</p>
                                    </div>

                                    {/* Service List */}
                                    <div className="flex flex-col justify-between">
                                        <ul className="grid grid-cols-1 gap-3">
                                            {cap.services.map((service, sIdx) => (
                                                <li key={sIdx} className="flex items-center justify-between text-sm font-medium text-gray-600 border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                                                    <span>{service}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-6 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ArrowUpRight className="w-5 h-5 text-gray-400" />
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
