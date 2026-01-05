"use client";

import { Grid } from "@/components/ui/Grid";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const columns = [
    {
        heading: "Products",
        items: [
            "Document Management System",
            "Business Process Management",
            "Bulk Emailing Solution",
            "SMS Gateway Server",
            "Customer Relationship Mgmt",
            "Human Resource Mgmt"
        ]
    },
    {
        heading: "Development",
        items: [
            "Software Development",
            "Web Development",
            "Offshore Development",
            "Mobile App Development",
            "E-Commerce Solutions"
        ]
    },
    {
        heading: "Services",
        items: [
            "Scanning & Digitization",
            "OCR, ICR & OMR Services",
            "CAF Processing",
            "Data Entry",
            "EBook / PDF Conversion"
        ]
    },
    {
        heading: "Services Contd.",
        items: [
            "IT Infrastructure Management",
            "Web Hosting",
            "Manpower Consulting",
            "XML Tagging",
            "Composition / Copy Editing"
        ]
    }
];

export function MassiveLinks() {
    return (
        <section className="py-24 bg-slate-50 border-t border-slate-200">
            <Grid>
                <div className="col-span-4 md:col-span-12 mb-12">
                    <h2 className="text-3xl font-bold text-corp-dark">Our Full Spectrum</h2>
                    <div className="h-1 w-20 bg-corp-blue mt-4 rounded-full" />
                </div>

                <div className="col-span-4 md:col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
                    {columns.map((col, i) => (
                        <div key={i} className="space-y-6">
                            <h3 className="text-lg font-bold text-corp-dark border-b border-slate-200 pb-2">{col.heading}</h3>
                            <ul className="space-y-3">
                                {col.items.map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-slate-500 hover:text-corp-blue transition-colors text-sm font-medium flex items-center group w-fit"
                                        >
                                            {item}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* CTA Box */}
                    <div className="col-span-1 sm:col-span-2 md:col-span-4 mt-12 p-8 bg-corp-dark rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Ready to modernize your infrastructure?</h3>
                            <p className="text-slate-400">Schedule a consultation with our system architects today.</p>
                        </div>
                        <button className="whitespace-nowrap bg-corp-blue text-white px-8 py-3 rounded-md font-bold hover:bg-blue-600 transition-colors">
                            Get a Quote
                        </button>
                    </div>
                </div>
            </Grid>
        </section>
    );
}
