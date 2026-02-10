'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Home, TrendingUp, Briefcase, Hammer, Wrench, FileText, ArrowRight, Zap } from 'lucide-react';

const Services = () => {
    const [activeTab, setActiveTab] = useState('buyers');

    const tabs = [
        { id: 'buyers', label: 'Buyer', icon: <Home /> },
        { id: 'sellers', label: 'Seller', icon: <TrendingUp /> },
        { id: 'investors', label: 'Investor', icon: <Briefcase /> },
    ];

    const serviceData = {
        buyers: {
            title: 'Buyer Representation',
            desc: 'We provide hands-on support with home searches, neighborhood insight, offer strategy, and closing coordination.',
            features: [
                'MLS & off-market search',
                'Private house coordination',
                'Neighborhood & school guidance',
                'Offer strategy & negotiation',
                'Lender referrals & financing',
                'Closing coordination'
            ],
            quickHelp: 'Not sure where to start? We pre-screen listings and connect you with leading lending options.',
            icon: <Home className="text-primary" size={40} />,
            readyText: 'Take the first step toward your Maryland home. We provide priority access to off-market listings and expert local insights.',
            readyBenefits: ['Priority Listing Access', 'Hyper-local Market Data', 'Expert Offer Strategy']
        },
        sellers: {
            title: 'Seller & Listing Services',
            desc: 'Maximize your sale price with targeted marketing, professional staging, and expert negotiation.',
            features: [
                'Home valuation & pricing',
                'Professional photography',
                'Targeted MLS marketing',
                'Open house coordination',
                'Offer review & negotiation',
                'Contract-to-closing support'
            ],
            quickHelp: 'We maximize sale price with targeted marketing and manage offers to close quickly.',
            icon: <TrendingUp className="text-primary" size={40} />,
            readyText: "Maximize your property's equity with our strategic market positioning and premium presentation.",
            readyBenefits: ['Professional Staging', 'High-end Content Creation', 'Contract-to-Closing Support']
        },
        investors: {
            title: 'Investor & Investment Services',
            desc: 'Identify high-yield opportunities and evaluate deals quickly with reliable market data.',
            features: [
                'Fix-and-flip & rental sourcing',
                'Cash flow & ROI analysis',
                'Off-market & pocket listings',
                'Market trends & rent estimates',
                'Rehab budgeting',
                'Portfolio growth strategy'
            ],
            quickHelp: 'We identify high-yield opportunities and help you evaluate deals quickly with data.',
            icon: <Briefcase className="text-primary" size={40} />,
            readyText: 'Gain a competitive edge with hyper-local data, off-market opportunities, and detailed financial modeling.',
            readyBenefits: ['ROI & Cash Flow Modeling', 'Off-market Deal Sourcing', 'Rehab Budgeting Advice']
        }
    };

    return (
        <section id="services" className="py-[var(--section-py)] bg-white">
            <div className="w-full px-[var(--container-px)]">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Complete Real Estate Services</h2>
                    <p className="max-w-3xl mx-auto text-slate-600 leading-relaxed text-base font-medium">
                        We provide full-service real estate guidance tailored to buyers, sellers, and investors across the Maryland market.
                        Every service is delivered with transparency, local expertise, and a client-first approach.
                    </p>
                </div>

                {/* Custom Tabs */}
                <div className="flex justify-center gap-2 sm:gap-4 mb-12 overflow-x-auto pb-4 px-2 no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-xs sm:text-base transition-all duration-300 whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                        >
                            {React.cloneElement(tab.icon, { size: 16, className: "sm:w-5 sm:h-5" })}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="grid lg:grid-cols-3 gap-6 mb-12"
                    >
                        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row gap-8">
                            <div className="flex-1">
                                <div className="mb-6">{serviceData[activeTab].icon}</div>
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">{serviceData[activeTab].title}</h3>
                                <p className="text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">{serviceData[activeTab].desc}</p>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {serviceData[activeTab].features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="md:w-64 p-6 sm:p-8 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex flex-col items-start border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    {activeTab === 'buyers' && <Home size={18} className="text-primary" />}
                                    {activeTab === 'sellers' && <TrendingUp size={18} className="text-primary" />}
                                    {activeTab === 'investors' && <Briefcase size={18} className="text-primary" />}
                                    Quick Help
                                </h4>
                                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                                    {serviceData[activeTab].quickHelp}
                                </p>
                                <Link href={`/services/${activeTab}`} className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all mt-auto pt-4">
                                    Learn More <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>

                        {/* Extra Card for the same category */}
                        <div className="p-8 rounded-2xl bg-slate-900 text-white flex flex-col justify-between overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-6 opacity-10">
                                <Zap size={100} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-4 relative z-10">Ready to start?</h3>
                                <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">
                                    {serviceData[activeTab].readyText}
                                </p>
                                <ul className="space-y-3 mb-8 relative z-10">
                                    {serviceData[activeTab].readyBenefits.map((benefit, i) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                                            <div className="w-1 h-1 rounded-full bg-primary" />
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link href={`/services/${activeTab}`} className="btn-premium w-full text-center py-3 text-sm">
                                Start Consultation
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Construction & Renovation Grid */}
                <div className="mt-24">
                    <h3 className="text-2xl font-black text-slate-900 mb-10 border-l-4 border-primary pl-6">
                        Construction & Renovation
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            id="construction"
                            icon={<Hammer className="text-primary" />}
                            title="Construction Referrals"
                            items={['Trusted local contractors', 'New build guidance', 'Project scoping', 'Timeline coordination']}
                        />
                        <ServiceCard
                            id="renovation"
                            icon={<Wrench className="text-primary" />}
                            title="Renovation Guidance"
                            items={['Pre-sale planning', 'Cost-benefit analysis', 'Estimate review', 'Repair coordination']}
                        />
                        <ServiceCard
                            id="documentation"
                            icon={<FileText className="text-primary" />}
                            title="Contracts & Docs"
                            items={['Purchase agreements', 'Disclosure forms', 'Deadline tracking', 'Title coordination']}
                            dark
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

const ServiceCard = ({ id, icon, title, items, dark = false }) => (
    <Link href={`/services/${id}`} className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 block relative overflow-hidden group ${dark ? 'bg-slate-900 border-slate-800 text-white shadow-2xl' : 'bg-white border-slate-100 shadow-lg shadow-slate-200/50 text-slate-900'
        }`}>
        {/* Decorative background icon for dark card */}
        {dark && (
            <div className="absolute -top-4 -right-4 text-white opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                {React.cloneElement(icon, { size: 100 })}
            </div>
        )}

        <div className="mb-4 relative z-10">{icon}</div>
        <h4 className="text-lg font-bold mb-4 relative z-10">{title}</h4>
        <div className="flex flex-col gap-4 mb-6 relative z-10">
            {items.map((item, i) => (
                <div key={i} className={`flex items-center gap-3 text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                </div>
            ))}
        </div>
        <div className="mt-auto flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all relative z-10">
            Learn More <ArrowRight size={16} />
        </div>
    </Link>
);

export default Services;
