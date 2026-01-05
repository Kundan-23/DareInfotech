"use client";

import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, Users, Building2, History, TrendingUp, Award } from "lucide-react";

export default function CompanyPage() {
    return (
        <main className="bg-bg-page min-h-screen text-text-primary font-sans selection:bg-dare-green selection:text-white transition-colors duration-300">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative pt-40 pb-24 px-6 border-b border-border-light overflow-hidden">
                {/* Background Grid - Consistent with Homepage */}
                <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                        backgroundSize: '40px 40px',
                        color: 'var(--text-primary)'
                    }}
                />

                <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-12 relative z-10">
                    <div className="col-span-12 lg:col-span-7">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-dare-green/10 rounded-full mb-8 border border-dare-green/20">
                            <span className="w-2 h-2 bg-dare-green rounded-full" />
                            <span className="text-xs font-mono uppercase tracking-widest text-dare-green">Since 2010</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9] text-text-primary">
                            The Silent<br />
                            <span className="text-dare-green">Backbone.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-xl border-l-2 border-text-primary pl-6">
                            We process the data that powers the nation. From railway logistics to census demographics, Dare Infotech moves India's digital infrastructure.
                        </p>
                    </div>

                    {/* Abstract Visual - "The Structure" */}
                    <div className="col-span-12 lg:col-span-5 h-[400px] bg-bg-surface border border-border-light relative overflow-hidden hidden lg:block">
                        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
                            {[...Array(16)].map((_, i) => (
                                <div key={i} className="border-r border-b border-border-light" />
                            ))}
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-text-primary flex items-center justify-center">
                            <Building2 className="w-12 h-12 text-bg-page" />
                        </div>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-bg-page/50 border-l border-b border-border-light" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-bg-page/50 border-r border-t border-border-light" />
                    </div>
                </div>
            </section>

            {/* KEY METRICS - Bento Style */}
            <section className="py-24 px-6 border-b border-border-light">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-border-dark dark:bg-border-light border border-border-light">
                        {[
                            { icon: History, label: "Experience", value: "14+", sub: "Years of Operation" },
                            { icon: Users, label: "Workforce", value: "250+", sub: "Full-Time Staff" },
                            { icon: TrendingUp, label: "Throughput", value: "1M+", sub: "Records / Daily" },
                            { icon: Globe, label: "Presence", value: "12", sub: "States Covered" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-bg-surface p-10 group hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                                <stat.icon className="w-6 h-6 text-text-secondary mb-6 group-hover:text-text-primary transition-colors" />
                                <div className="text-4xl font-bold tracking-tight mb-2 text-text-primary">{stat.value}</div>
                                <div className="text-sm font-bold text-text-primary uppercase tracking-wide mb-1">{stat.label}</div>
                                <div className="text-xs text-text-secondary font-mono">{stat.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MANIFESTO & TIMELINE */}
            <section className="py-32 px-6">
                <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-16">

                    {/* Left: The Mission */}
                    <div className="col-span-12 lg:col-span-5 sticky top-32 h-fit">
                        <h2 className="text-4xl font-bold tracking-tight mb-8 text-text-primary">
                            Speed is<br />Sovereignty.
                        </h2>
                        <div className="prose prose-lg text-text-secondary">
                            <p>
                                In a country of 1.4 billion, manual processes aren't just slow—they are a denial of service.
                            </p>
                            <p>
                                We believe that efficient data processing is a civic duty. When we digitize a railway record, we aren't just saving paper; we are saving a passenger's time. When we process a census form, we are ensuring a citizen counts.
                            </p>
                            <p className="font-medium text-text-primary">
                                We are the invisible layer of efficiency beneath the visible layer of governance.
                            </p>
                        </div>
                    </div>

                    {/* Right: The History (Swiss Timeline) */}
                    <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                        <div className="border-l border-border-light ml-3">
                            {[
                                { year: "2010", title: "The Beginning", desc: "Founded in Kolkata with a clear mandate: solve the 'paper problem' for local municipalities." },
                                { year: "2014", title: "The Railway Contract", desc: "A pivotal moment. Eastern Railways entrusted us with digitizing their colossal archives. We delivered." },
                                { year: "2018", title: "Platform Shift", desc: "Launched DareDOCS (EDMS) and DareBPM. Pivot from 'Service Bureau' to 'Technology Partner'." },
                                { year: "2020", title: "Pandemic Response", desc: "While the world stopped, our digital infrastructure kept essential government services running." },
                                { year: "2023", title: "National Scale", desc: "Now operating in 12 states with 5 dedicated processing centers. The backbone is stronger than ever." }
                            ].map((item, i) => (
                                <div key={i} className="relative pl-12 pb-16 last:pb-0 group">
                                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-bg-surface border-2 border-border-light rounded-full group-hover:border-text-primary group-hover:scale-125 transition-all" />
                                    <span className="text-sm font-mono text-text-secondary mb-2 block">{item.year}</span>
                                    <h3 className="text-xl font-bold mb-3 text-text-primary group-hover:text-dare-green transition-colors">{item.title}</h3>
                                    <p className="text-text-secondary leading-relaxed text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CERTIFICATIONS - Grid */}
            <section className="py-24 px-6 bg-bg-surface border-t border-border-light">
                <div className="max-w-[1400px] mx-auto text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-text-primary">Certified Excellence</h2>
                    <p className="text-text-secondary">Our processes are audited by the world's strictest standards.</p>
                </div>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-bg-page p-8 border border-border-light flex items-start gap-6 shadow-sm">
                        <div className="p-3 bg-dare-green text-white rounded">
                            <Award className="w-8 h-8" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-xl font-bold mb-2 text-text-primary">ISO 9001:2015</h4>
                            <p className="text-text-secondary text-sm leading-relaxed">
                                Global standard for Quality Management Systems. Ensures consistent delivery across all our processing centers.
                            </p>
                        </div>
                    </div>
                    <div className="bg-bg-page p-8 border border-border-light flex items-start gap-6 shadow-sm">
                        <div className="p-3 bg-dare-green text-white rounded">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-xl font-bold mb-2 text-text-primary">ISO 27001:2013</h4>
                            <p className="text-text-secondary text-sm leading-relaxed">
                                Gold standard for Information Security. Your data is encrypted, segregated, and audit-logged.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
