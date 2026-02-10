'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    Compass,
    Package,
    ShieldCheck,
    FileCheck,
    Heart
} from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            title: "1. Tell Us About Your Goals",
            icon: <MessageSquare className="text-primary" size={28} />,
            content: "Getting started is simple. Share a few details about what you’re looking to accomplish—whether that’s buying a home, selling a property, or investing. Our Maryland Realty team responds quickly to answer questions, offer expert guidance, and understand your timeline, budget, and priorities. You can also reach us directly by phone 7 days a week."
        },
        {
            title: "2. Strategy Built Around You",
            icon: <Compass className="text-primary" size={28} />,
            content: "Unlike platforms that connect you to outside agents, we are your agent. We create a tailored strategy based on your goals, market conditions, and financial objectives. Whether you’re navigating a competitive purchase, preparing a home for sale, or evaluating an investment opportunity, every decision is guided by data, experience, and local market insight."
        },
        {
            title: "3. End-to-End Real Estate Solutions",
            icon: <Package className="text-primary" size={28} />,
            content: "Maryland Realty goes beyond traditional real estate services. We provide full support from start to finish, including buying and selling representation, investment sourcing and analysis, construction and renovation guidance, and contractor coordination. This integrated approach ensures better outcomes, tighter timelines, and fewer surprises."
        },
        {
            title: "4. Negotiation, Execution & Protection",
            icon: <ShieldCheck className="text-primary" size={28} />,
            content: "We handle negotiations, contract terms, timelines, and contingency management to protect your interests at every stage. Our team ensures that offers are strong, risks are minimized, and opportunities are fully leveraged—whether you’re purchasing, selling, or investing."
        },
        {
            title: "5. Stress-Free Documentation & Closing",
            icon: <FileCheck className="text-primary" size={28} />,
            content: "You never have to worry about paperwork. We manage contract preparation, disclosures, addendums, and coordination with title and escrow teams. From the first signature to final closing, we ensure accuracy, compliance, and a smooth transaction—so you can move forward with confidence."
        },
        {
            title: "6. Long-Term Support Beyond the Transaction",
            icon: <Heart className="text-primary" size={28} />,
            content: "Our relationship doesn’t end at closing. Whether you need renovation guidance, future investment planning, or market advice, Maryland Realty remains a trusted partner for your real estate journey. We are here to support your growth and goals for years to come."
        }
    ];

    return (
        <section className="py-[var(--section-py)] bg-white overflow-hidden">
            <div className="w-full px-[var(--container-px)] max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
                        How Maryland Realty Works
                    </h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </div>
                <p className="max-w-3xl mx-auto text-slate-600 leading-relaxed text-base">
                    Our streamlined process ensures a seamless experience from your first consultation to your final closing and beyond.
                </p>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
                        >
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-primary/5 group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                                        {step.icon}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                                        {step.content}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
