"use client";

import { Database, Code, ScanLine, Server, ArrowUpRight } from "lucide-react";

// Infrastructure Stats (Replaces Terminal)
export function InfrastructureTerminal() {
    return (
        <section className="py-32 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#000212] to-[#000212]" />

            <div className="max-w-5xl mx-auto relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight">
                    Infrastructure as <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400">Intelligent Code.</span>
                </h2>
                <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-12">
                    We provided managed IT services for high-scale enterprises.
                    From web hosting to manpower consulting, we handle the complexity.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard label="Uptime" value="99.99%" />
                    <StatCard label="Latency" value="<40ms" />
                    <StatCard label="Security" value="SOC2" />
                    <StatCard label="Support" value="24/7" />
                </div>
            </div>
        </section>
    );
}

function StatCard({ label, value }: any) {
    return (
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="text-3xl font-mono font-bold text-text-primary mb-1">{value}</div>
            <div className="text-sm text-text-secondary">{label}</div>
        </div>
    );
}


// Bento Grid (Solutions)
export function SolutionsMatrix() {
    return (
        <section className="py-24 px-6 bg-[#000212]" id="products">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-3xl font-bold text-text-primary mb-4">Our Expertise</h2>
                        <p className="text-text-secondary max-w-xl">
                            Comprehensive solutions designed for enterprise implementation.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 auto-rows-[300px] gap-6">
                    {/* Products - Large Card */}
                    <div className="md:col-span-3 lg:col-span-6 row-span-2 rounded-3xl p-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-50 group-hover:opacity-100 transition-opacity">
                            <Database className="w-24 h-24 text-indigo-500/20" />
                        </div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="p-3 w-fit rounded-xl bg-indigo-500/20 text-indigo-300 mb-4">
                                <Database className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-text-primary mb-4">Products</h3>
                                <ul className="space-y-3">
                                    <ListItem>Document Management Solution (DareDocs)</ListItem>
                                    <ListItem>Business Process Management (DareBPM)</ListItem>
                                    <ListItem>Bulk Emailing Solution</ListItem>
                                    <ListItem>SMS Gateway Server</ListItem>
                                    <ListItem>CRM System</ListItem>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Development - Tall Card */}
                    <div className="md:col-span-3 lg:col-span-3 row-span-2 rounded-3xl p-8 bg-white/5 border border-white/10 hover:border-white/20 transition-colors group">
                        <div className="p-3 w-fit rounded-xl bg-teal-500/20 text-teal-300 mb-6">
                            <Code className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-text-primary mb-6">Development</h3>
                        <ul className="space-y-4">
                            <ListItem>Software Development</ListItem>
                            <ListItem>Web Development</ListItem>
                            <ListItem>Offshore Development</ListItem>
                            <ListItem>Ecommerce Solutions</ListItem>
                            <ListItem>Mobile App Development</ListItem>
                        </ul>
                        <div className="mt-8 pt-6 border-t border-white/5">
                            <div className="text-xs text-text-secondary uppercase tracking-widest mb-2">Tech Stack</div>
                            <div className="text-sm text-text-primary font-mono">PHP, HTML5, WP, React</div>
                        </div>
                    </div>

                    {/* Services - Wide Card */}
                    <div className="md:col-span-6 lg:col-span-3 row-span-1 rounded-3xl p-8 bg-white/5 border border-white/10 hover:border-white/20 transition-colors relative overflow-hidden">
                        <div className="absolute -right-4 -bottom-4 text-white/5 transform rotate-12">
                            <ScanLine className="w-32 h-32" />
                        </div>
                        <div className="relative z-10">
                            <div className="p-3 w-fit rounded-xl bg-pink-500/20 text-pink-300 mb-4">
                                <ScanLine className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-text-primary mb-2">Services</h3>
                            <div className="text-sm text-text-secondary space-y-1">
                                <div>Scanning & Digitization</div>
                                <div>OCR, ICR & OMR Services</div>
                                <div>CAF Processing</div>
                            </div>
                        </div>
                    </div>

                    {/* Infrastructure - Standard Card */}
                    <div className="md:col-span-6 lg:col-span-3 row-span-1 rounded-3xl p-8 bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                        <div className="p-3 w-fit rounded-xl bg-orange-500/20 text-orange-300 mb-4">
                            <Server className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-text-primary mb-2">Infrastructure</h3>
                        <div className="text-sm text-text-secondary space-y-1">
                            <div>Web Hosting Services</div>
                            <div>Manpower Consulting</div>
                            <div>Managed IT Services</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ListItem({ children }: any) {
    return (
        <li className="flex items-start gap-3 text-sm text-text-secondary group-hover:text-text-primary transition-colors">
            <div className="mt-1 h-1.5 w-1.5 rounded-full bg-white/20 flex-shrink-0" />
            <span className="leading-relaxed">{children}</span>
        </li>
    );
}
