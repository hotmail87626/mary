'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    Instagram,
    Facebook,
    Twitter,
    MessageSquare
} from 'lucide-react';
import Image from 'next/image';
import contactHero from '../assets/conacthero.png';

const Contact = () => {
    const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        // Simulate form submission
        setTimeout(() => {
            setFormStatus('success');
        }, 1500);
    };

    return (
        <div className="bg-white">
            {/* Hero Section - 100vh */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-slate-900/40 z-10" />
                    <Image
                        src={contactHero}
                        alt="Contact Background"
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
                            Get In Touch
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 tracking-tight leading-[1.1]">
                            Let's Discuss Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light italic">
                                Maryland Real Estate Goals
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium mb-12">
                            Have a specific question or ready to start your journey? Our team is standing by to provide the expert guidance you need.
                        </p>
                    </motion.div>
                </div>

                <div className="absolute bottom-10 left-1/2 -track-x-1/2 flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] mb-2">Scroll to explore</span>
                    <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
                </div>
            </section>

            {/* Main Contact Section */}
            <section id="contact-form" className="py-[var(--section-py)] bg-white relative">
                <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                    <div className="grid lg:grid-cols-2 gap-20">
                        {/* Left Column: Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div>
                                <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Contact Information</h2>
                                <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                                    Whether you're looking to buy, sell, or invest, we're here to help you navigate the Maryland market with ease.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex gap-6 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Direct Line</p>
                                        <a href="tel:+14438513172" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">+1 (443) 851-3172</a>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Email Address</p>
                                        <a href="mailto:ali@marylandrealty.com" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">ali@marylandrealty.com</a>
                                    </div>
                                </div>

                                <div className="flex gap-6 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Office Location</p>
                                        <p className="text-xl font-bold text-slate-900">Serving all of Maryland, USA</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-100">
                                <p className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-widest">Follow Our Journey</p>
                                <div className="flex gap-4">
                                    {[
                                        { icon: <Instagram size={20} />, label: 'Instagram' },
                                        { icon: <Facebook size={20} />, label: 'Facebook' },
                                        { icon: <Twitter size={20} />, label: 'Twitter' }
                                    ].map((social, idx) => (
                                        <a
                                            key={idx}
                                            href="#"
                                            className="w-12 h-12 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                                            aria-label={social.label}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 rounded-[3rem] p-8 sm:p-12 border border-slate-100 shadow-xl shadow-slate-200/50"
                        >
                            {formStatus === 'success' ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                                    <p className="text-slate-500 mb-8 font-medium">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => setFormStatus('idle')}
                                        className="text-primary font-bold hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Send a Message</h3>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="John Doe"
                                                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                                                <input
                                                    required
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                placeholder="+1 (555) 000-0000"
                                                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Your Message</label>
                                            <textarea
                                                required
                                                rows="4"
                                                placeholder="Tell us about your real estate needs..."
                                                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium resize-none"
                                            ></textarea>
                                        </div>
                                        <button
                                            disabled={formStatus === 'sending'}
                                            type="submit"
                                            className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:bg-primary-light transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                                        >
                                            {formStatus === 'sending' ? 'Sending...' : (
                                                <>
                                                    Send Message <Send size={20} />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Quick Connect Section */}
            <section className="py-20 bg-slate-50 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-[var(--container-px)]">
                    <div className="grid sm:grid-cols-3 gap-8">
                        <div className="p-8 bg-white rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                            <Clock className="text-primary mb-6" size={32} />
                            <h4 className="font-bold text-slate-900 mb-2">Office Hours</h4>
                            <p className="text-slate-500 text-sm">Mon - Sun: 8:00 AM - 8:00 PM</p>
                        </div>
                        <div className="p-8 bg-white rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                            <MessageSquare className="text-primary mb-6" size={32} />
                            <h4 className="font-bold text-slate-900 mb-2">Instant Chat</h4>
                            <p className="text-slate-500 text-sm">Average response: 15 mins</p>
                        </div>
                        <div className="p-8 bg-white rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                            <CheckCircle2 className="text-primary mb-6" size={32} />
                            <h4 className="font-bold text-slate-900 mb-2">Free Consultation</h4>
                            <p className="text-slate-500 text-sm">Strategy sessions available</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
