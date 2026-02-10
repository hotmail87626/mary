'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/#home' },
        { name: 'Services', href: '/#services' },
        { name: 'Design Models', href: '/design-models' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    // Helper to handle link style based on page and scroll
    const getLinkStyle = () => {
        if (isScrolled) return 'text-slate-700 hover:text-primary';
        if (isHome) return 'text-slate-600 hover:text-primary';
        return 'text-slate-700 hover:text-primary'; // Fallback for subpages
    };

    const getLogoStyle = () => {
        if (isScrolled) return 'text-primary';
        if (isHome) return 'text-primary';
        return 'text-primary';
    };

    const getGlassStyle = () => {
        if (isScrolled) return 'py-4 glass shadow-lg';
        if (isHome) return 'py-6 bg-transparent';
        return 'py-4 glass shadow-lg'; // Subpages always have glass
    };

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${getGlassStyle()}`}>
            <div className="w-full px-[var(--container-px)] flex justify-between items-center">
                <Link href="/" className={`text-2xl font-extrabold tracking-tighter ${getLogoStyle()}`}>
                    Maryland Realty
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-10 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-bold tracking-tight transition-colors ${getLinkStyle()}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/consultation" className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-light transition-all shadow-md">
                        Consultation
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-primary" onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} className="text-primary" />}
                </button>
            </div>

            {/* Mobile Menu with Backdrop */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop - Press anywhere to close */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm md:hidden z-[-1]"
                        />

                        {/* Premium Menu Box */}
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="absolute top-[calc(100%+1rem)] left-4 right-4 bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl p-8 border border-white/20 md:hidden flex flex-col items-center gap-6"
                        >
                            <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-2" />
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-extrabold text-slate-800 hover:text-primary transition-colors tracking-tight"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/consultation"
                                className="w-full text-center py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:bg-primary-light transition-all mt-2"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Free Consultation
                            </Link>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
