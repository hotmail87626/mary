'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const Comparison = () => {
    const [activeTab, setActiveTab] = useState('selling');

    const tabs = [
        { id: 'selling', label: 'Selling a Home' },
        { id: 'buying', label: 'Buying a Home' },
        { id: 'investing', label: 'Investing' }
    ];

    const content = {
        selling: {
            md: [
                "Full-service representation with transparent, competitive pricing",
                "One dedicated agent managing your transaction from start to finish",
                "Data-driven pricing, offer strategy, and negotiation",
                "Deep local market and neighborhood expertise",
                "End-to-end support from listing through closing",
                "Construction and renovation guidance under one roof",
                "Trusted contractor and service-provider network",
                "Proactive communication and hands-on problem solving"
            ],
            trad: [
                "Standard commission structures with little flexibility",
                "Multiple parties involved with no single point of accountability",
                "Generic advice not tailored to your goals",
                "Reliance on public listings and surface-level information",
                "Limited guidance when issues arise during the transaction",
                "Renovation and contractor coordination handled separately",
                "Reactive support instead of proactive planning"
            ]
        },
        buying: {
            md: [
                "Priority access to off-market and pocket listings",
                "One dedicated agent managing your search and purchase",
                "Expert offer strategy and fierce negotiation",
                "Hyper-local neighborhood and school district insight",
                "Complete support from first tour to final signature",
                "Renovation scoping and cost-estimation for potential purchases",
                "Direct access to vetted local mortgage and closing experts",
                "Hands-on management of inspections and contingencies"
            ],
            trad: [
                "Limited to public MLS listings and standard search tools",
                "Rotating team members or less focused attention",
                "Generic offer templates without deep strategic backing",
                "General area knowledge without granular local insight",
                "Minimal follow-through after the offer is accepted",
                "No internal construction or renovation expertise",
                "Reliance on broad, third-party vendor referrals",
                "Reactive handling of deadllines and paperwork"
            ]
        },
        investing: {
            md: [
                "Targeted sourcing for fix-and-flip or rental assets",
                "One dedicated partner evaluating ROI and cash flow",
                "Advanced financial modeling and market trend analysis",
                "Deep understanding of high-growth Maryland sub-markets",
                "Strategic acquisition and disposition guidance",
                "In-house renovation oversight for rapid project completion",
                "Trusted network for property management and maintenance",
                "Sophisticated deal structuring and risk mitigation"
            ],
            trad: [
                "Generic search parameters that miss specialized deals",
                "Agent may not understand specific investor financial needs",
                "Generic market data lacking investment-grade nuance",
                "Broad market coverage without surgical neighborhood focus",
                "Limited experience with high-volume portfolio growth",
                "No coordination between purchase and project start",
                "No dedicated network for post-purchase management",
                "Basic representation that doesn't account for exit strategy"
            ]
        }
    };

    return (
        <section className="py-[var(--section-py)] bg-white overflow-hidden">
            <div className="w-full px-[var(--container-px)] max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
                        Maryland Realty Makes Real Estate Simple
                    </h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-12" />

                    {/* Sub-Tabs */}
                    <div className="flex justify-center gap-2 sm:gap-4 p-1 bg-slate-100 rounded-full w-fit mx-auto shadow-inner border border-slate-200">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === tab.id
                                    ? 'bg-white text-primary shadow-md scale-105'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    {/* VS Indicator */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:flex items-center justify-center w-12 h-12 bg-white border-2 border-slate-100 rounded-full shadow-lg font-black text-slate-300 pointer-events-none italic">
                        VS
                    </div>

                    <div className="grid lg:grid-cols-2 gap-0 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50">

                        {/* Left Column: Maryland Realty */}
                        <div className="bg-primary p-8 sm:p-12 text-white relative">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <CheckCircle2 size={200} />
                            </div>
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-widest mb-6">
                                    The Better Way
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black mb-10 leading-tight">Working With Maryland Realty</h3>

                                <AnimatePresence mode="wait">
                                    <motion.ul
                                        key={activeTab}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.4 }}
                                        className="space-y-6"
                                    >
                                        {content[activeTab].md.map((point, i) => (
                                            <li key={i} className="flex gap-4 group">
                                                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-primary transition-all">
                                                    <CheckCircle2 size={16} />
                                                </div>
                                                <p className="text-white/90 font-medium leading-snug">{point}</p>
                                            </li>
                                        ))}
                                    </motion.ul>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right Column: Traditional */}
                        <div className="bg-slate-50 p-8 sm:p-12 text-slate-800 relative">
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-6">
                                    Traditional Experience
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black mb-10 text-slate-400 leading-tight">Traditional Real Estate</h3>

                                <AnimatePresence mode="wait">
                                    <motion.ul
                                        key={activeTab}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.4 }}
                                        className="space-y-6 opacity-60"
                                    >
                                        {content[activeTab].trad.map((point, i) => (
                                            <li key={i} className="flex gap-4">
                                                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-400">
                                                    <XCircle size={16} />
                                                </div>
                                                <p className="text-slate-500 font-medium leading-snug">{point}</p>
                                            </li>
                                        ))}
                                    </motion.ul>
                                </AnimatePresence>

                                <div className="mt-12 p-4 rounded-xl bg-slate-200/50 border border-slate-200">
                                    <p className="text-xs text-slate-400 font-medium leading-relaxed italic">
                                        Don’t settle for the traditional approach. Experience the Maryland Realty difference where proactive planning meets proven results.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <Link href="/consultation" className="btn-premium group inline-flex items-center gap-2">
                        Start Your Journey With Us <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Comparison;
