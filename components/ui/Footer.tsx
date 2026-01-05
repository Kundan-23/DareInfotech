"use client";

import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-ramp-dark text-white pt-20 pb-12 border-t border-border-light">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-bold text-lg tracking-tighter">
                                D
                            </div>
                            <span className="font-bold text-xl tracking-tight">Dare Infotech</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">
                            Empowering businesses with paperless solutions and automated workflows since 2010.
                        </p>
                        <div className="flex flex-col gap-2 text-sm text-gray-500">
                            <span>Kolkata, India</span>
                            <span>info@dareinfotech.com</span>
                        </div>
                    </div>

                    {/* Links Columns */}
                    {[
                        {
                            title: "Products",
                            links: ["DareDOCS", "DareBPM", "Enterprise Messaging", "CRM Solutions"]
                        },
                        {
                            title: "Services",
                            links: ["Scanning & Digitization", "Microfilming", "Variable Data Printing", "Web Hosting", "Software Development"]
                        },
                        {
                            title: "Company",
                            links: ["About Us", "Our Clients", "Careers", "Contact", "Privacy Policy"]
                        },
                        {
                            title: "Connect",
                            links: ["LinkedIn", "Facebook", "Twitter"]
                        }
                    ].map((column, idx) => (
                        <div key={idx} className="col-span-1">
                            <h4 className="font-semibold mb-4 text-white">{column.title}</h4>
                            <ul className="space-y-3">
                                {column.links.map((link) => (
                                    <li key={link}>
                                        <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © 2026 Dare Infotech. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <span className="text-gray-500 text-sm">Terms</span>
                        <span className="text-gray-500 text-sm">Privacy</span>
                        <span className="text-gray-500 text-sm">Security</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
