'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    CheckCircle2,
    ArrowRight,
    Shield,
    Users,
    TrendingUp,
    Hammer
} from 'lucide-react';
import Image from 'next/image';
import consultationHero from '../assets/consultionhero.png';

const Consultation = () => {
    const services = [
        {
            icon: <Shield className="text-primary" size={24} />,
            title: "Seller Consultation",
            description: "A comprehensive analysis of your property's value, market positioning, and a tailored strategy to maximize your return.",
            features: ["Professional Valuation", "Pricing Strategy", "Marketing Plan"]
        },
        {
            icon: <Users className="text-primary" size={24} />,
            title: "Buyer Strategy",
            description: "Navigate the Maryland market with confidence. We help you identify opportunities and negotiate the best terms.",
            features: ["Market Analysis", "Neighborhood Insights", "Negotiation Support"]
        },
        {
            icon: <TrendingUp className="text-primary" size={24} />,
            title: "Investment Analysis",
            description: "For serious investors. We provide data-backed insights into rental yields, appreciation potential, and risk assessment.",
            features: ["ROI Projection", "Risk Assessment", "Portfolio Strategy"]
        },
        {
            icon: <Hammer className="text-primary" size={24} />,
            title: "Renovation Guidance",
            description: "Thinking of upgrading? Get expert advice on which renovations will actually add value to your specific property.",
            features: ["ROI Valuation", "Vendor Connections", "Design Strategy"]
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero Section - 100vh */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-slate-900/40 z-10" />
                    <Image
                        src={consultationHero}
                        alt="Consultation Background"
                        fill
                        className="object-cover opacity-80"
                        priority
                    />
                </div>

                <div className="relative z-20 text-center px-[var(--container-px)] max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary-light text-xs font-bold uppercase tracking-widest mb-8">
                            Start Your Journey
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 tracking-tight leading-[1.1]">
                            Professional <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light italic">
                                Real Estate Consultation
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium mb-12">
                            A 15-minute strategy call can save you thousands. Expert guidance for every step of your real estate journey in Maryland.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a
                                href="tel:+14438513172"
                                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-2xl font-extrabold flex items-center justify-center gap-3 hover:bg-primary-light hover:-translate-y-1 transition-all shadow-2xl shadow-primary/20"
                            >
                                <Phone size={20} />
                                Call Now
                            </a>
                            <a
                                href="#services"
                                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-extrabold flex items-center justify-center gap-3 hover:bg-white/20 transition-all"
                            >
                                Learn More
                                <ArrowRight size={20} />
                            </a>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-10 left-1/2 -track-x-1/2 flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] mb-2">Scroll to explore</span>
                    <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
                </div>
            </section>

            {/* Service Pillars */}
            <section id="services" className="py-[var(--section-py)] bg-white">
                <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                    <div className="text-center mb-20">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">How We Can Help</h2>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            Whether you're selling a luxury home or buying your first property, we provide the data and advocacy you need.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 sm:p-12 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
                                <p className="text-slate-600 mb-8 leading-relaxed font-medium">
                                    {service.description}
                                </p>
                                <div className="space-y-3">
                                    {service.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-center gap-3 text-sm font-bold text-slate-800">
                                            <CheckCircle2 size={18} className="text-emerald-500" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Details Section */}
            <section className="py-[var(--section-py)] bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="max-w-7xl mx-auto px-[var(--container-px)] relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-3xl font-extrabold mb-8 tracking-tight italic">Direct Access to Expertise</h2>
                            <p className="text-slate-400 text-lg mb-12 max-w-lg">
                                Skip the automated filters and long hold times. Talk directly to our lead experts who manage the Maryland market every day.
                            </p>

                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Direct Line</p>
                                        <a href="tel:+14438513172" className="text-xl font-bold hover:text-primary transition-colors">+1 (443) 851-3172</a>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email Address</p>
                                        <a href="mailto:ali@marylandrealty.com" className="text-xl font-bold hover:text-primary transition-colors">ali@marylandrealty.com</a>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Office Location</p>
                                        <p className="text-xl font-bold">Maryland, United States</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 sm:p-12">
                            <h3 className="text-2xl font-bold mb-8 tracking-tight">Book Your Slot</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 items-center">
                                    <Clock className="text-primary" size={24} />
                                    <div>
                                        <p className="font-bold">Available Today</p>
                                        <p className="text-sm text-slate-400">Limited strategy slots available</p>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed italic text-center">
                                    "We provide a human-first, data-backed approach that ensures your real estate goals are met with precision."
                                </p>
                                <button className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:bg-primary-light transition-all flex items-center justify-center gap-3">
                                    Schedule Strategy Call <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Consultation;
