'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, CheckCircle2, AlertCircle } from 'lucide-react';

const CommissionCalculator = () => {
    const [price, setPrice] = useState(263200);

    // Constants
    const MIN_COMMISSION = 3000;
    const MD_LISTING_RATE = 0.015;
    const BUYER_AGENT_RATE = 0.03;
    const TRADITIONAL_RATE = 0.06;

    // Calculations
    const mdListingComm = Math.max(price * MD_LISTING_RATE, MIN_COMMISSION);
    const buyerComm = price * BUYER_AGENT_RATE;

    const mdTotalComm = mdListingComm + buyerComm;
    const tradTotalComm = price * TRADITIONAL_RATE;
    const savings = tradTotalComm - mdTotalComm;

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        }).format(val);
    };

    return (
        <section className="py-[var(--section-py)] bg-slate-50 overflow-hidden">
            <div className="w-full px-[var(--container-px)] max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Built to Save You Money, Backed by Full Service</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </div>
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">

                    {/* Left Column: Sidebar Comparison */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <div className="bg-slate-900 text-white p-5 rounded-2xl flex-1 flex flex-col justify-between shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-10">
                                <TrendingDown size={80} />
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-lg font-black mb-4 leading-tight">
                                    Get full service for just 1.5% <span className="text-primary-light block text-sm font-bold mt-1">($3,000 minimum)</span>
                                </h3>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2.5 group">
                                        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary transition-colors">
                                            <CheckCircle2 size={18} className="text-primary group-hover:text-white" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Maryland Realty</p>
                                            <p className="text-sm font-black">1.5% Listing Fee</p>
                                        </div>
                                    </div>

                                    <div className="h-px bg-white/10 w-full" />

                                    <div className="flex items-center gap-2.5 opacity-60">
                                        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                                            <AlertCircle size={18} className="text-slate-400" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-0.5">Traditional</p>
                                            <p className="text-sm font-bold">3% Listing Fee</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-3 border-t border-white/10 relative z-10">
                                <p className="text-slate-400 text-[9px] italic leading-tight">
                                    * Buyer’s agent commission still applies.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Main Calculator */}
                    <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40">
                        <div className="mb-6">
                            <h2 className="text-xl font-black text-slate-900 mb-1 tracking-tight">Commission Savings Calculator</h2>
                            <p className="text-slate-500 text-sm">Adjust home price to see your savings.</p>
                        </div>

                        {/* Slider Section */}
                        <div className="mb-8">
                            <div className="flex justify-between items-end mb-3">
                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Home Price</label>
                                <div className="text-2xl font-black text-primary transition-all">
                                    {formatCurrency(price)}
                                </div>
                            </div>

                            <div className="relative group pt-1 pb-4">
                                <input
                                    type="range"
                                    min="100000"
                                    max="2000000"
                                    step="1000"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-primary-light transition-all"
                                    style={{
                                        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(price - 100000) / (2000000 - 100000) * 100}%, #f1f5f9 ${(price - 100000) / (2000000 - 100000) * 100}%, #f1f5f9 100%)`
                                    }}
                                />
                                <div className="flex justify-between mt-2 text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
                                    <span>$100k</span>
                                    <span>$2M</span>
                                </div>
                            </div>
                        </div>

                        {/* Results Grid */}
                        <div className="grid sm:grid-cols-2 gap-3">
                            <motion.div
                                key={`md-${price}`}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 border-l-4 border-l-primary"
                            >
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-0.5">Maryland Realty Total</p>
                                <h4 className="text-xl font-black text-slate-900">{formatCurrency(mdTotalComm)}</h4>
                            </motion.div>

                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 border-l-4 border-l-slate-300">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-0.5">Others – 6% Total</p>
                                <h4 className="text-xl font-black text-slate-400">{formatCurrency(tradTotalComm)}</h4>
                            </div>

                            <motion.div
                                key={`savings-${price}`}
                                initial={{ opacity: 0, y: 3 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="col-span-1 sm:col-span-2 p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-between gap-4"
                            >
                                <div>
                                    <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[8px] font-black uppercase tracking-widest mb-1">
                                        Your Savings
                                    </div>
                                    <h4 className="text-xl font-black text-emerald-600 tracking-tight">
                                        {formatCurrency(savings)}
                                    </h4>
                                </div>
                                <div className="text-right hidden sm:block">
                                    <p className="text-slate-600 text-[10px] font-medium leading-tight">
                                        Keep more equity <br />
                                        with Maryland Realty.
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        <div className="mt-4 flex items-center gap-1.5 text-slate-400">
                            <AlertCircle size={10} />
                            <p className="text-[8px] font-medium italic">
                                1.5% listing fee ($3k min) + 3% buyer fee.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CommissionCalculator;
