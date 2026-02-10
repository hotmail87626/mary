'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, MapPin, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const MoveMeterPreview = () => {
    return (
        <section className="py-[var(--section-py)] bg-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
                    {/* Content */}
                    <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-bold mb-6"
                            >
                                <Calculator size={16} />
                                <span>New Move Map Tool</span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight"
                            >
                                See How Your Next <br />
                                <span className="text-primary-light">Move Scores</span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-slate-400 text-base mb-10 max-w-lg leading-relaxed"
                            >
                                Compare distances, housing affordability, and quality of life instantly with our professional move analysis tool.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <Link
                                    href="/move-meter"
                                    className="btn-premium inline-flex items-center gap-3"
                                >
                                    Launch The Move Map <ArrowRight size={20} />
                                </Link>
                            </motion.div>
                        </div>

                        {/* Visual Preview */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="relative"
                        >
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                                <div className="space-y-6">
                                    {/* Mock UI elements */}
                                    <div className="flex justify-between items-center text-white/60 text-sm">
                                        <span>Maryland Realty Move Map Score</span>
                                        <TrendingUp size={16} className="text-emerald-400" />
                                    </div>

                                    <div className="flex items-end gap-2">
                                        <span className="text-6xl font-extrabold text-white">84</span>
                                        <span className="text-emerald-400 font-bold mb-2">Excellent</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { label: 'Housing', score: 85, color: 'bg-emerald-500' },
                                            { label: 'Life Quality', score: 92, color: 'bg-emerald-500' },
                                            { label: 'Job Market', score: 78, color: 'bg-yellow-500' },
                                            { label: 'Cost of Living', score: 72, color: 'bg-yellow-500' },
                                        ].map((item, idx) => (
                                            <div key={idx} className="space-y-2">
                                                <div className="flex justify-between text-xs text-white/60">
                                                    <span>{item.label}</span>
                                                    <span>{item.score}%</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${item.score}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                                                        className={`h-full ${item.color}`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Floaties */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-primary text-white p-4 rounded-2xl shadow-xl flex items-center gap-3"
                            >
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold opacity-60">Destination</p>
                                    <p className="font-bold">Maryland, MD</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MoveMeterPreview;
