'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Download,
    Share2,
    Printer,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    Map,
    ShieldCheck,
    Zap
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const MoveMeterReport = () => {
    const router = useRouter();

    // Mock data for the report
    const analysisData = [
        {
            category: "Housing & Affordability",
            score: 82,
            status: "Positive",
            insights: [
                "Median home values are 15% lower than your current area.",
                "Property tax rates are slightly higher but offset by lower insurance costs.",
                "High inventory of single-family homes in your preferred price range."
            ]
        },
        {
            category: "Economic Opportunity",
            score: 88,
            status: "Excellent",
            insights: [
                "Major tech and healthcare hub with 4.2% annual job growth.",
                "Average household income is $92,000, providing high purchasing power.",
                "Proximity to major corporate headquarters."
            ]
        },
        {
            category: "Lifestyle & Community",
            score: 75,
            status: "Neutral",
            insights: [
                "Top-rated public school districts within a 5-mile radius.",
                "Slightly longer average commute times during peak hours.",
                "Walking score is 68, classified as 'Somewhat Walkable'."
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-[var(--container-px)]">
            <div className="max-w-6xl mx-auto">
                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
                    <button
                        onClick={() => router.push('/move-meter')}
                        className="group flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Back to The Move Map
                    </button>

                    <div className="flex gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                            <Share2 size={18} /> Share
                        </button>
                        <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                            <Printer size={18} /> Print
                        </button>
                        <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                            <Download size={18} /> Download PDF
                        </button>
                    </div>
                </div>

                {/* Report Hero */}
                <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 mb-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent blur-[100px]" />
                    </div>

                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-6">
                                <CheckCircle2 size={16} />
                                <span>Move Analysis Complete</span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-8 tracking-tight leading-[1.05]">
                                Your Detailed <br />
                                <span className="text-primary-light italic">Move Report</span>
                            </h1>
                            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 font-medium">
                                Based on your preference for <span className="text-white font-bold">Maryland</span>,
                                this move has a strategic alignment score of 84%.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-white">
                                            {i === 1 && <Map size={16} />}
                                            {i === 2 && <ShieldCheck size={16} />}
                                            {i === 3 && <Zap size={16} />}
                                        </div>
                                    ))}
                                </div>
                                <span className="text-slate-400 text-sm font-medium">Over 1,200 data points analyzed</span>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <div className="relative">
                                <svg className="w-48 h-48 transform -rotate-90">
                                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                                    <motion.circle
                                        cx="96"
                                        cy="96"
                                        r="88"
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 88}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                                        animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - 0.84) }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        className="text-emerald-500"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                    <span className="text-6xl font-extrabold">84</span>
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60 mt-2">Success Score</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="space-y-8 mb-16">
                    {analysisData.map((section, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">{section.category}</h3>
                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold 
                    ${section.status === 'Excellent' ? 'bg-emerald-50 text-emerald-600' :
                                            section.status === 'Positive' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                                        <TrendingUp size={12} /> {section.status} Score
                                    </div>
                                </div>
                                <div className="text-4xl font-extrabold text-slate-900">{section.score}%</div>
                            </div>

                            <div className="space-y-4">
                                {section.insights.map((insight, i) => (
                                    <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 rounded-2xl border border-slate-200/50">
                                        <div className="mt-1 w-5 h-5 rounded-full bg-white flex items-center justify-center text-primary border border-slate-200 shrink-0">
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <p className="text-slate-600 font-medium leading-relaxed">{insight}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Consultation CTA */}
                <div className="bg-primary/5 rounded-[3rem] p-10 md:p-16 border border-primary/10 text-center">
                    <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mx-auto mb-10 shadow-inner">
                        <AlertCircle size={32} />
                    </div>
                    <h2 className="text-xl md:text-3xl font-extrabold text-slate-900 mb-8 tracking-tight italic">
                        Ready to Make Your Move?
                    </h2>
                    <p className="text-base md:text-lg mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                        Data is just the beginning. Our Maryland experts help you navigate
                        the local market and find the perfect home for your lifestyle.
                    </p>
                    <button className="btn-premium px-16 py-5 text-lg shadow-2xl hover:scale-105 transition-transform">
                        Schedule a Free Consultation
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MoveMeterReport;
