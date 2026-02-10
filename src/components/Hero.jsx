'use client';

import React from 'react';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import heromain from '../assets/heromain.png';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-blue-50/30">
            {/* Background with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/60 via-transparent to-transparent z-10" />
                <Image
                    src={heromain}
                    alt="Maryland Luxury Home"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
            </div>

            <div className="w-full px-[var(--container-px)] relative z-20 -translate-y-10 md:translate-y-0">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-slate-900 md:pl-12 lg:pl-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/50 border border-blue-200 text-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                            <Star size={14} className="flex-shrink-0" fill="currentColor" />
                            <span className="truncate">Maryland's Premier Real Estate Experts</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.05] mb-8 tracking-tight">
                            Maryland Real Estate <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                                You Can Trust.
                            </span>
                        </h1>

                        <p className="text-base text-slate-600 mb-10 max-w-md leading-relaxed font-medium">
                            Full-service real estate guidance for buyers, sellers, and investors.
                            From expert valuation to final closing, we manage every detail so you can move forward with confidence.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                            <Link href="/consultation" className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-xl font-bold flex items-center gap-3 justify-center hover:bg-primary-light hover:-translate-y-1 transition-all shadow-xl shadow-primary/20 whitespace-nowrap">
                                Free Consultation
                                <ArrowRight size={20} />
                            </Link>
                            <div className="flex -space-x-3 items-center">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm flex-shrink-0 relative">
                                        <Image
                                            src={`https://i.pravatar.cc/100?img=${i + 10}`}
                                            alt="Agent"
                                            fill
                                            sizes="40px"
                                            className="object-cover"
                                        />
                                    </div>
                                ))}
                                <div className="pl-6 text-sm">
                                    <p className="font-bold text-slate-900 whitespace-nowrap">Join 1,200+</p>
                                    <p className="text-slate-500 text-xs whitespace-nowrap">Happy Homeowners</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Smaller Stats Card */}
                    <div className="hidden md:flex justify-end relative lg:pr-12">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[80px]" />

                        <div className="bg-white p-5 rounded-2xl border border-blue-100 shadow-xl relative overflow-hidden group max-w-[320px]">
                            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Zap size={80} />
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">Free Market Valuation</h3>
                            <p className="text-slate-500 text-[11px] mb-4 leading-relaxed">Quick local valuation or buyer strategy — start with a 15‑minute consult.</p>

                            <div className="grid grid-cols-2 gap-2 mb-4">
                                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center">
                                    <span className="text-primary text-xl font-black">12+</span>
                                    <span className="text-slate-500 text-[8px] uppercase font-bold tracking-wider">Years Exp</span>
                                </div>
                                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center">
                                    <span className="text-primary text-xl font-black">1.2k</span>
                                    <span className="text-slate-500 text-[8px] uppercase font-bold tracking-wider">Deals Done</span>
                                </div>
                                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center">
                                    <span className="text-primary text-xl font-black">7</span>
                                    <span className="text-slate-500 text-[8px] uppercase font-bold tracking-wider">Avg Days</span>
                                </div>
                                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center">
                                    <div className="flex gap-0.5 mb-0.5">
                                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={8} fill="#facc15" stroke="none" />)}
                                    </div>
                                    <span className="text-slate-500 text-[8px] uppercase font-bold tracking-wider">Reviews</span>
                                </div>
                            </div>

                            <button className="w-full py-2.5 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors shadow-lg text-xs">
                                Request Valuation
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-300">
                <span className="text-[10px] uppercase font-bold tracking-tighter">Explore</span>
                <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
            </div>
        </section>
    );
};

export default Hero;
