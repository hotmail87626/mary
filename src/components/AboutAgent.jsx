'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Briefcase, CheckCircle2, ShieldCheck, Users, MapPin, Zap, Hammer } from 'lucide-react';
import Image from 'next/image';
import agentImg from '../assets/Intro Ali.png';

const AboutAgent = () => {
    const stats = [
        { label: 'Years Experience', value: '16+', icon: <Award className="text-primary" size={20} /> },
        { label: 'Five-Star Reviews', value: '19', icon: <Star className="text-primary" size={20} fill="currentColor" /> },
        { label: 'Sales Last 12 Months', value: '39', icon: <Briefcase className="text-primary" size={20} /> },
    ];

    const features = [
        { title: 'Full-time, licensed real estate professionals', icon: <ShieldCheck size={18} /> },
        { title: 'Proven track record across buying, selling, and investing', icon: <CheckCircle2 size={18} /> },
        { title: 'Deep local market and neighborhood expertise', icon: <MapPin size={18} /> },
        { title: 'Skilled negotiators focused on protecting your interests', icon: <Users size={18} /> },
        { title: 'End-to-end transaction management from contract to closing', icon: <Zap size={18} /> },
        { title: 'Construction and renovation guidance under one roof', icon: <Hammer size={18} /> },
        { title: 'Backed by a trusted network of contractors', icon: <Users size={18} /> },
        { title: 'Tech-enabled communication for faster updates', icon: <Zap size={18} /> },
    ];

    return (
        <section className="py-[var(--section-py)] bg-white overflow-hidden">
            <div className="w-full px-[var(--container-px)] max-w-6xl mx-auto">
                {/* Agent Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden mb-20 shadow-xl shadow-slate-200/50"
                >
                    <div className="flex flex-col md:flex-row items-stretch">
                        <div className="md:w-1/3 lg:w-1/4 relative min-h-[300px]">
                            <Image
                                src={agentImg}
                                alt="M. Ali"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="md:w-2/3 lg:w-3/4 p-8 sm:p-12 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
                                <Star size={12} fill="currentColor" /> Top-Rated Local Agent
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 font-heading">M. Ali</h2>
                            <p className="text-primary font-bold text-lg mb-8">Maryland Realty</p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                                {stats.map((stat, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2">
                                            {stat.icon}
                                            <span className="text-2xl font-extrabold text-slate-900">{stat.value}</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Content Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-8 leading-tight">
                            A Full-Service Real Estate <br />
                            Partner You Can Trust
                        </h3>
                        <div className="space-y-6 text-slate-600 leading-relaxed text-sm sm:text-base">
                            <p>
                                At Maryland Realty, you work directly with a dedicated, full-service real estate professional — not a referral platform or rotating agent pool. From buying and selling to investing and renovation strategy, every step is handled with experience, precision, and accountability.
                            </p>
                            <p>
                                Our approach is hands-on, data-driven, and focused on delivering the best possible outcome for your specific goals — whether that’s maximizing sale price, negotiating the right purchase, or building long-term value.
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-5">
                            <ShieldCheck size={120} />
                        </div>
                        <h4 className="text-xl font-bold mb-8 relative z-10">What Sets Maryland Realty Apart</h4>
                        <div className="grid sm:grid-cols-2 gap-y-6 gap-x-8 relative z-10">
                            {features.map((feature, i) => (
                                <div key={i} className="flex gap-3 group">
                                    <div className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                                        {feature.icon}
                                    </div>
                                    <p className="text-[13px] font-medium text-slate-300 leading-snug">
                                        {feature.title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutAgent;
