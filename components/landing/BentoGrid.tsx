"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Files, Cog, Mail, Users } from "lucide-react";

export function BentoGrid() {
    return (
        <section id="products" className="py-32 bg-bg-page transition-colors duration-300">
            <div className="max-w-[1400px] mx-auto px-6">

                {/* Header - Editorial Style */}
                <div className="grid grid-cols-12 gap-6 mb-20 items-end">
                    <div className="col-span-12 lg:col-span-8">
                        <h2 className="text-6xl font-bold tracking-tighter text-text-primary mb-6">
                            Core Platform.
                        </h2>
                    </div>
                    <div className="col-span-12 lg:col-span-4 text-right">
                        <p className="text-text-secondary font-medium">Integrated Solutions v4.0</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-800">

                    {/* Card 1: DareDOCS */}
                    <div className="md:col-span-2 bg-white dark:bg-zinc-900 p-12 min-h-[500px] flex flex-col justify-between group hover:bg-gray-50 dark:hover:bg-black transition-colors">
                        <div className="max-w-md">
                            <div className="w-10 h-10 border border-black dark:border-white flex items-center justify-center mb-8">
                                <Files className="w-5 h-5 text-black dark:text-white" />
                            </div>
                            <h3 className="text-3xl font-bold text-black dark:text-white mb-4 tracking-tight">DareDOCS™</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
                                The definitive Electronic Document Management System (EDMS). Architected for compliance, speed, and infinite scalability.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-medium text-black dark:text-white cursor-pointer">
                            <span className="border-b border-black dark:border-white pb-0.5">Explore EDMS</span>
                            <ArrowUpRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>

                    {/* Card 2: DareBPM */}
                    <div className="bg-white dark:bg-zinc-900 p-12 min-h-[500px] flex flex-col justify-between group hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-500">
                        <div>
                            <div className="w-10 h-10 border border-current flex items-center justify-center mb-8">
                                <Cog className="w-5 h-5" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 tracking-tight">DareBPM</h3>
                            <p className="text-gray-500 dark:text-gray-400 group-hover:text-gray-300 dark:group-hover:text-gray-600 transition-colors">
                                Enterprise workflow automation. Define logic, assign roles, and eliminate bottlenecks.
                            </p>
                        </div>
                        <ArrowUpRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Card 3: Messaging */}
                    <div className="bg-white dark:bg-zinc-900 p-12 min-h-[400px] flex flex-col justify-between group hover:bg-gray-50 dark:hover:bg-black transition-colors">
                        <div>
                            <div className="w-10 h-10 border border-gray-200 dark:border-zinc-700 flex items-center justify-center mb-8">
                                <Mail className="w-5 h-5 text-black dark:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-black dark:text-white mb-4 tracking-tight">Messaging</h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                High-throughput API gateway for SMS and Email broadcasts.
                            </p>
                        </div>
                        <ArrowUpRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Card 4: CRM */}
                    <div className="md:col-span-2 bg-white dark:bg-zinc-900 p-12 min-h-[400px] flex flex-col justify-between group hover:bg-gray-50 dark:hover:bg-black transition-colors">
                        <div className="max-w-md">
                            <div className="w-10 h-10 border border-gray-200 dark:border-zinc-700 flex items-center justify-center mb-8">
                                <Users className="w-5 h-5 text-black dark:text-white" />
                            </div>
                            <h3 className="text-3xl font-bold text-black dark:text-white mb-4 tracking-tight">Custom CRM</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
                                Tailored-fit Customer Relationship Management. Designed around your specific organizational hierarchy.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-sm font-medium text-black dark:text-white">
                            <span className="border-b border-black dark:border-white pb-0.5">View Case Studies</span>
                            <ArrowUpRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
