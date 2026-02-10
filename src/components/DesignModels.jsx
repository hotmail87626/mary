'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Home, Utensils, Bath, Bed, Paintbrush, Hammer, ClipboardCheck, Users } from 'lucide-react';
import Image from 'next/image';

// Import Assets
import house1 from '../assets/House Models (1).png';
import house2 from '../assets/House Models (2).png';
import house3 from '../assets/House Models (3).png';
import house4 from '../assets/House Models (4).png';
import house5 from '../assets/House Models (5).png';
import house6 from '../assets/House Models (6).png';
import house7 from '../assets/House Models (7).png';
import house8 from '../assets/House Models (8).png';
import house9 from '../assets/House Models (9).png';
import house10 from '../assets/House Models (10).png';
import house11 from '../assets/House Models (11).png';
import house12 from '../assets/House Models (12).png';
import house13 from '../assets/House Models (13).png';
import house14 from '../assets/House Models (14).png';
import house15 from '../assets/House Models (15).png';

import kitchenLiving1 from '../assets/Kitchen & Living (1).png';
import kitchenLiving2 from '../assets/Kitchen & Living (2).png';
import kitchenLiving3 from '../assets/Kitchen & Living (3).png';
import kitchenLiving4 from '../assets/Kitchen & Living (4).png';
import kitchenLiving5 from '../assets/Kitchen & Living (5).png';
import kitchenLiving6 from '../assets/Kitchen & Living (6).png';
import kitchenLiving7 from '../assets/Kitchen & Living (7).png';
import kitchenLiving8 from '../assets/Kitchen & Living (8).png';
import kitchenLiving9 from '../assets/Kitchen & Living (9).png';
import kitchenLiving10 from '../assets/Kitchen & Living (10).png';

import room1 from '../assets/Room Models (1).png';
import room2 from '../assets/Room Models (2).png';
import room3 from '../assets/Room Models (3).png';
import room4 from '../assets/Room Models (4).png';

import heroBg from '../assets/renohero.png';

const DesignModels = () => {
    const homeModels = [
        { image: house1, name: "Modern Comfort Home", desc: "Sleek lines and functional spaces" },
        { image: house2, name: "Classic Value Upgrade", desc: "Timeless design with modern efficiency" },
        { image: house3, name: "Luxury Full Remodel", desc: "High-end finishes for premium living" },
        { image: house4, name: "The Urban Retreat", desc: "Contemporary city living redefined" },
        { image: house5, name: "Coastal Heritage", desc: "Light, airy, and inviting atmospheres" },
        { image: house6, name: "Suburban Distinction", desc: "Enhanced curb appeal and layout" },
    ];

    const kitchenModels = [
        { image: kitchenLiving1, name: "Modern Open Kitchen", desc: "Seamless integration with living areas" },
        { image: kitchenLiving2, name: "Family-Focused Kitchen", desc: "Built for connection and utility" },
        { image: kitchenLiving3, name: "Investor Kitchen Refresh", desc: "High-impact, cost-effective upgrades" },
        { image: kitchenLiving4, name: "Professional Chef's Suite", desc: "Premium appliances and ergonomic design" },
    ];

    const bathroomModels = [
        { image: room1, name: "Spa-Inspired Master", desc: "Tranquil retreat with premium textures" },
        { image: room2, name: "Modern Minimalist Bath", desc: "Clean lines and efficient use of space" },
        { image: room3, name: "Classic Elegance Suite", desc: "Traditional luxury with modern fixtures" },
        { image: room4, name: "Compact Luxury Wash", desc: "Maximizing style in smaller footprints" },
    ];

    const livingModels = [
        { image: kitchenLiving7, name: "Cozy Contemporary Living", desc: "Warm lighting and inviting textures" },
        { image: kitchenLiving8, name: "Luminous Lounge", desc: "Maximizing natural light and airflow" },
        { image: kitchenLiving9, name: "Grand Entertainment Suite", desc: "Designed for hosting and comfort" },
        { image: kitchenLiving10, name: "Refined Bedroom Sanctuary", desc: "Quiet luxury for restful nights" },
    ];

    return (
        <div className="bg-white selection:bg-primary/10">
            {/* HERO SECTION */}
            <section className="relative min-h-[70vh] flex items-center pt-24 overflow-hidden bg-slate-50/30 py-[var(--section-py)]">
                <div className="absolute inset-0 z-0 text-slate-900 md:pl-12 lg:pl-20">
                    <Image src={heroBg} alt="Hero Background" fill className="object-cover opacity-15" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                </div>

                <div className="w-full px-[var(--container-px)] relative z-10 -translate-y-10 md:translate-y-0">
                    <div className="md:pl-12 lg:pl-20">
                        <div className="max-w-3xl">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-block px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest mb-6"
                            >
                                Visualization & Design
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] mb-8 tracking-tight text-slate-900"
                            >
                                Design Models That <br />
                                <span className="text-primary italic">Turn Ideas Into Reality</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                                className="text-base text-slate-600 mb-10 max-w-md leading-relaxed font-medium"
                            >
                                We’ve curated a collection of design models to help our clients visualize what’s possible. These concepts reflect the quality and outcomes we deliver — and every model can be customized to fit your home and goals.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                                className="flex flex-wrap gap-4"
                            >
                                <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5">
                                    Explore Our Models
                                </button>
                                <button className="px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:border-primary hover:text-primary transition-all">
                                    Schedule a Consultation
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRO EXPLANATION */}
            <section className="py-[var(--section-py)] border-y border-slate-100 bg-slate-50/50">
                <div className="max-w-4xl mx-auto px-[var(--container-px)] text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="p-6 md:p-10"
                    >
                        <h2 className="text-xl md:text-3xl font-extrabold text-slate-800 leading-[1.3] mb-8">
                            Every home and every client is unique. These models are not fixed templates — they are <span className="text-primary italic border-b-2 border-primary/20">starting points</span>.
                        </h2>
                        <p className="text-slate-600 text-base leading-relaxed max-w-2xl mx-auto font-medium">
                            We use them to help you imagine the end result and then manage the entire process to bring it to life — from planning to final delivery.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* MAIN CONTENT - MODEL SECTIONS */}
            <div className="space-y-24 py-24">
                {/* SECTION 1: HOME MODELS */}
                <ModelSection
                    title="Home Models"
                    icon={<Home className="text-primary" size={24} />}
                    description="Complete home transformation concepts designed to improve layout, flow, and long-term value. Ideal for full renovations and property upgrades."
                    models={homeModels}
                />

                {/* SECTION 2: KITCHEN MODELS */}
                <ModelSection
                    title="Kitchen Models"
                    icon={<Utensils className="text-primary" size={24} />}
                    description="High-impact kitchen concepts that balance modern design, functionality, and return on investment."
                    models={kitchenModels}
                />

                {/* SECTION 3: BATHROOM MODELS */}
                <ModelSection
                    title="Bathroom Models"
                    icon={<Bath className="text-primary" size={24} />}
                    description="Thoughtfully designed bathroom concepts focused on comfort, efficiency, and timeless appeal."
                    models={bathroomModels}
                />

                {/* SECTION 4: LIVING & BEDROOM MODELS */}
                <ModelSection
                    title="Living & Bedroom Models"
                    icon={<Bed className="text-primary" size={24} />}
                    description="Living and bedroom spaces designed for comfort, light, and flexibility — perfect for daily living and maximizing appeal."
                    models={livingModels}
                />
            </div>

            {/* CUSTOMIZATION SECTION */}
            <section className="py-[var(--section-py)] bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary blur-[180px] rounded-full" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500 blur-[180px] rounded-full" />
                </div>

                <div className="max-w-6xl mx-auto px-[var(--container-px)] relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-xl md:text-3xl font-extrabold mb-6 tracking-tight italic">Every Model Is Fully Customizable</h2>
                        <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
                            These models are meant to inspire. We customize every detail — layouts, materials, and finishes — to match your specific vision.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        <ProcessItem icon={<Paintbrush size={20} />} title="Design & Planning" />
                        <ProcessItem icon={<Hammer size={20} />} title="Renovation & Construction" />
                        <ProcessItem icon={<Users size={20} />} title="Contractor Coordination" />
                        <ProcessItem icon={<ClipboardCheck size={20} />} title="Project Oversight" />
                    </div>

                    <div className="text-center">
                        <button className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-base hover:bg-primary-dark transition-all shadow-2xl flex items-center gap-3 mx-auto group">
                            Talk About Your Custom Model
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* WHO THIS IS FOR SECTION */}
            <section className="py-[var(--section-py)] bg-slate-50">
                <div className="max-w-6xl mx-auto px-[var(--container-px)]">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight uppercase tracking-widest text-[10px] opacity-50">Designed For</h2>
                        <div className="h-1.5 w-12 bg-primary mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ClientType
                            title="Homeowners"
                            subtitle="Planning Renovations"
                            description="Turn your current house into your dream home with curated designs tailored to your lifestyle."
                        />
                        <ClientType
                            title="Sellers"
                            subtitle="Preparing for Market"
                            description="Strategic upgrades that maximize resale value and appeal to modern buyers for a faster sale."
                        />
                        <ClientType
                            title="Investors"
                            subtitle="Value-Add Projects"
                            description="Identify and execute the highest ROI improvements to scale your property's market worth."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const ModelSection = ({ title, icon, description, models }) => (
    <section className="px-6">
        <div className="max-w-7xl mx-auto">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        {icon}
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
                </div>
                <p className="text-base text-slate-500 max-w-2xl leading-relaxed">{description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {models.map((model, idx) => (
                    <ModelCard key={idx} {...model} />
                ))}
            </div>
        </div>
    </section>
);

const ModelCard = ({ image, name, desc }) => (
    <motion.div
        whileHover={{ y: -6 }}
        className="group relative rounded-xl overflow-hidden shadow-md border border-slate-100 aspect-[4/3] cursor-pointer"
    >
        <Image src={image} alt={name} fill className="object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-70 group-hover:opacity-80 transition-opacity" />

        <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <h3 className="text-lg font-bold text-white mb-0.5">{name}</h3>
            <p className="text-slate-300 text-xs mb-3 font-medium opacity-90">{desc}</p>
            <div className="flex">
                <span className="text-[10px] uppercase tracking-wider font-bold text-primary bg-white px-3 py-1 rounded-full opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Customize <ArrowRight className="inline-block ml-1" size={10} />
                </span>
            </div>
        </div>
    </motion.div>
);

const ProcessItem = ({ icon, title }) => (
    <div className="flex flex-col gap-4 p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all group overflow-hidden relative">
        <div className="text-primary relative z-10 transition-transform group-hover:scale-110">{icon}</div>
        <h4 className="font-bold text-sm tracking-wide relative z-10">{title}</h4>
        <div className="absolute -right-4 -bottom-4 opacity-5 text-white group-hover:scale-110 transition-transform">
            {icon}
        </div>
    </div>
);

const ClientType = ({ title, subtitle, description }) => (
    <div className="flex flex-col text-left p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
        <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <CheckCircle2 size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-4">{subtitle}</p>
        <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
);

export default DesignModels;
