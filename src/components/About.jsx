'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Star, ArrowRight, MapPin, Award, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image'; // Import next/image
import agentImg from '../assets/Intro Ali.png';
import aboutHero from '../assets/marylandaboutushero.png';
import missionImg from '../assets/aboutcardolderbody.png';

const About = () => {
    return (
        <div className="pt-0">
            {/* Hero Section - Edge to Edge */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900 pt-20" >
                <div className="absolute inset-0 z-0 text-slate-900 sm:text-slate-900 md:pl-12 lg:pl-20">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900 z-10" />
                    <Image
                        src={aboutHero}
                        alt="Maryland Realty Architecture"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="relative z-20 text-center px-[var(--container-px)] max-w-5xl -translate-y-10 md:translate-y-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-white mb-8 tracking-tight">
                            Redefining Maryland <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light italic">
                                Real Estate.
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium text-white">
                            A full-service real estate partner dedicated to transparency, expertise, and your long-term success.
                        </p>
                    </motion.div>
                </div>
            </section >

            {/* Our Mission - Two Column */}
            < section className="py-[var(--section-py)] bg-white" >
                <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8 leading-[1.2] tracking-tight">
                                More Than Just a Transaction. <br />
                                A Partnership for Life.
                            </h2>
                            <div className="space-y-6 text-slate-600 leading-relaxed text-base font-medium">
                                <p>
                                    At Maryland Realty, we believe that real estate is about more than just buying or selling property—it's about building futures. Our approach is founded on the principle of direct, accountable partnership.
                                </p>
                                <p>
                                    Founded by industry veterans, we saw a need for a more integrated, transparent model that combines traditional real estate services with construction oversight, investment analysis, and hyper-local data.
                                </p>
                                <div className="pt-4 flex flex-wrap gap-4">
                                    <div className="flex items-center gap-2 text-primary font-bold">
                                        <CheckCircle2 size={20} /> Professional Excellence
                                    </div>
                                    <div className="flex items-center gap-2 text-primary font-bold">
                                        <CheckCircle2 size={20} /> Local Accountability
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 shadow-2xl"
                        >
                            {/* Placeholder for Team/Office Image */}
                            <Image
                                src={missionImg}
                                alt="Maryland Realty Mission"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section >

            {/* Strategic Pillars - Re-using "Why Us" Content */}
            < section className="py-[var(--section-py)] bg-slate-50" >
                <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">The Maryland Realty Advantage</h2>
                        <p className="text-slate-500 text-lg font-medium">Built on transparency, driven by results.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-10 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:-translate-y-2 transition-transform duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary mb-8 shadow-inner">
                                <Shield size={28} />
                            </div>
                            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Unmatched Expertise</h3>
                            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                                With over 16 years of hyper-local experience, we provide deep market insights that automated platforms simply can't touch.
                            </p>
                        </div>

                        <div className="p-10 rounded-3xl bg-slate-900 text-white shadow-2xl hover:-translate-y-2 transition-transform duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-primary mb-8 border border-white/10">
                                <Users size={28} />
                            </div>
                            <h3 className="text-xl font-extrabold mb-4">Dedicated Advocacy</h3>
                            <p className="text-slate-300 leading-relaxed text-sm lg:text-base">
                                You're never a number in a rotation. You work with a dedicated lead agent who manages your interests from first contact to final closing.
                            </p>
                        </div>

                        <div className="p-10 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:-translate-y-2 transition-transform duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary mb-8 shadow-inner">
                                <Star size={28} />
                            </div>
                            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Integrated Solutions</h3>
                            <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                                From renovation guidance to investment financial modeling, we bring all real estate services under one professional roof.
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* Picture Gallery Section - Bleed Grid */}
            < section className="py-[var(--section-py)] bg-white overflow-hidden" >
                <div className="px-[var(--container-px)] mb-12">
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Experience Our Work</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-slate-100 rounded-2xl overflow-hidden group relative cursor-pointer">
                            <div className="w-full h-full flex items-center justify-center text-slate-300 text-[10px] uppercase font-bold tracking-widest">
                                [ Gallery Image {i} Placeholder ]
                            </div>
                            <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <p className="text-white text-xs font-bold uppercase tracking-widest">View Property</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section >

            {/* Leadership / Founder Section */}
            < section className="py-[var(--section-py)] bg-slate-900 text-white relative overflow-hidden" >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="max-w-7xl mx-auto px-[var(--container-px)] relative z-10">
                    <div className="grid lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-5">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
                                <div className="relative aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                                    <Image src={agentImg} alt="M. Ali" className="object-cover" fill />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                                Founder & Lead Agent
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-extrabold mb-8 tracking-tight italic">M. Ali</h2>
                            <div className="grid sm:grid-cols-3 gap-8 mb-10">
                                <div>
                                    <span className="block text-3xl font-extrabold text-primary mb-1">16+</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Years of Experience</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-extrabold text-primary mb-1">1,200+</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Transactions Completed</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-extrabold text-primary mb-1">19</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Five-Star Reviews</span>
                                </div>
                            </div>
                            <p className="text-slate-400 text-lg leading-relaxed mb-10">
                                "Maryland Realty was born from a desire to return focus to the client. In an industry increasingly dominated by impersonal platforms, we provide a human-first, data-backed approach that ensures your home is more than just a listing."
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* Call to Action - Bleed */}
            < section className="py-20 bg-primary" >
                <div className="max-w-7xl mx-auto px-[var(--container-px)] flex flex-col md:flex-row items-center justify-between gap-12">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight text-center md:text-left">
                        Ready to find your <br className="hidden sm:block" />
                        Maryland home?
                    </h2>
                    <Link href="/consultation" className="px-12 py-5 bg-white text-primary rounded-2xl font-extrabold hover:bg-slate-50 hover:-translate-y-1 transition-all shadow-2xl flex items-center gap-3">
                        Get in Touch <ArrowRight size={20} />
                    </Link>
                </div>
            </section >
        </div >
    );
};

export default About;
