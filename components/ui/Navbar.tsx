"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Files, Cog, Mail, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeHover, setActiveHover] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Products", href: "#products", hasDropdown: true },
        { name: "Services", href: "#services", hasDropdown: true },
        { name: "Company", href: "/company", hasDropdown: false },
        { name: "Support", href: "#support", hasDropdown: false },
    ];

    return (
        <nav
            onMouseLeave={() => setActiveHover(null)}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || activeHover
                ? "bg-bg-surface/90 backdrop-blur-md border-b border-border-light py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between relative z-50">
                {/* Logo */}
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <img
                        src="/dare-logo.png"
                        alt="Dare Infotech Logo"
                        className="h-12 w-auto object-contain"
                    />
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 h-full">
                    {navLinks.map((item) => (
                        <div
                            key={item.name}
                            className="relative h-full flex items-center"
                            onMouseEnter={() => item.hasDropdown && setActiveHover(item.name)}
                        >
                            <Link
                                href={item.href}
                                className={`text-[15px] font-medium flex items-center gap-1 transition-colors ${activeHover === item.name ? "text-dare-green" : "text-text-secondary hover:text-dare-green"
                                    }`}
                            >
                                {item.name}
                                {item.hasDropdown && (
                                    <ChevronDown className={`w-3 h-3 transition-transform ${activeHover === item.name ? "rotate-180" : ""}`} />
                                )}
                            </Link>
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4">
                    <Link href="#" className="hidden sm:block">
                        <span className="text-[15px] font-medium text-text-primary hover:text-dare-green transition-colors mr-2">Client Login</span>
                    </Link>
                    <Link href="#" className="hidden sm:block">
                        <button className="px-5 py-2.5 rounded-none bg-dare-green text-white font-medium text-sm hover:bg-dare-dark-green transition-colors border border-transparent">
                            Get started
                        </button>
                    </Link>

                    <ThemeToggle />

                    <button
                        className="md:hidden text-text-primary"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Mega Menu Dropdowns */}
            <AnimatePresence>
                {activeHover && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 bg-bg-surface border-b border-border-light shadow-xl z-40 overflow-hidden"
                    >
                        <div className="max-w-[1400px] mx-auto px-6 py-12">
                            {activeHover === "Products" && (
                                <div className="grid grid-cols-12 gap-12">
                                    <div className="col-span-3 border-r border-border-light pr-12">
                                        <h3 className="font-semibold text-text-primary mb-4">Core Platform</h3>
                                        <p className="text-sm text-text-secondary leading-relaxed">
                                            Our integrated suite of automation tools designed for high-scale enterprise operations.
                                        </p>
                                        <Link href="/all-products" className="text-sm underline mt-4 block text-text-primary font-medium hover:text-dare-green">
                                            View all products
                                        </Link>
                                    </div>
                                    <div className="col-span-9 grid grid-cols-2 gap-8">
                                        <DropdownItem
                                            icon={Files}
                                            title="DareDOCS"
                                            desc="Enterprise Document Management System with automated archival."
                                        />
                                        <DropdownItem
                                            icon={Cog}
                                            title="DareBPM"
                                            desc="Business Process Automation engine for complex workflows."
                                        />
                                        <DropdownItem
                                            icon={Users}
                                            title="Custom CRM"
                                            desc="Tailored customer relationship management solutions."
                                        />
                                        <DropdownItem
                                            icon={Mail}
                                            title="Messaging Gateway"
                                            desc="High-volume SMS & Email broadcast infrastructure."
                                        />
                                    </div>
                                </div>
                            )}

                            {activeHover === "Services" && (
                                <div className="grid grid-cols-12 gap-12">
                                    <div className="col-span-3 border-r border-border-light pr-12">
                                        <h3 className="font-semibold text-text-primary mb-4">Expertise</h3>
                                        <p className="text-sm text-text-secondary leading-relaxed">
                                            Beyond software, we provide manpower and infrastructure to ensure your success.
                                        </p>
                                    </div>
                                    <div className="col-span-9 grid grid-cols-3 gap-8">
                                        <div>
                                            <h4 className="font-medium text-text-primary mb-4 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-text-primary" /> Digitization
                                            </h4>
                                            <ul className="space-y-3 text-sm text-text-secondary">
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Scanning & OCR</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Data Entry Processing</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Physical Archival</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-text-primary mb-4 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-text-primary" /> Engineering
                                            </h4>
                                            <ul className="space-y-3 text-sm text-text-secondary">
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Custom Development</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Mobile Applications</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Web Portals</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-text-primary mb-4 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-text-primary" /> Infrastructure
                                            </h4>
                                            <ul className="space-y-3 text-sm text-text-secondary">
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Cloud Hosting</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Staff Augmentation</li>
                                                <li className="hover:text-dare-green cursor-pointer transition-colors">Technical Support</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-bg-page flex flex-col p-6"
                    >
                        <div className="flex justify-between items-center mb-10">
                            <span className="font-bold text-xl text-text-primary">Menu</span>
                            <button onClick={() => setMobileMenuOpen(false)} className="text-text-primary">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="flex flex-col gap-6 text-2xl font-medium text-text-primary">
                            {navLinks.map((item) => (
                                <Link key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                        <div className="mt-auto flex flex-col gap-4">
                            <button className="w-full py-4 bg-border-light text-text-primary font-medium text-lg rounded-lg">
                                Client Login
                            </button>
                            <button className="w-full py-4 bg-dare-green text-white font-medium text-lg rounded-lg">
                                Get Started
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function DropdownItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <a href="#" className="flex gap-4 group">
            <div className="w-10 h-10 rounded-lg bg-border-light flex items-center justify-center shrink-0 group-hover:bg-dare-green group-hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h4 className="font-semibold text-text-primary text-sm mb-1 group-hover:text-dare-green transition-colors">{title}</h4>
                <p className="text-sm text-text-secondary leading-snug max-w-xs">{desc}</p>
            </div>
        </a>
    )
}
