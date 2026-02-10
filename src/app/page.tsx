'use client';

import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import CommissionCalculator from '../components/CommissionCalculator';
import AboutAgent from '../components/AboutAgent';
import Comparison from '../components/Comparison';
import MoveMeterPreview from '../components/MoveMeterPreview';
import { LocationCard, Feature } from '../components/HomeComponents';
import { MapPin, Shield, Star, Users } from 'lucide-react';

// Images - Note: Importing from assets depends on Next.js handling. 
// Next.js handles imports of images as objects essentially.
import innerharbor from '../assets/innerharbor.jpg';
import federalhill from '../assets/expertise (1).png';
import annapolis from '../assets/annapolis.jpg';

export default function Home() {
    return (
        <>
            <Hero />
            <Services />

            {/* Neighborhood Expertise */}
            <section className="py-[var(--section-py)] bg-slate-50 overflow-hidden">
                <div className="w-full px-[var(--container-px)]">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Maryland Neighborhood Expertise</h2>
                        <p className="text-slate-600 leading-relaxed text-base sm:text-lg mb-8">
                            Local insight into Maryland's most desirable neighborhoods, high-growth investment areas,
                            and lifestyle-focused communities.
                        </p>
                        <button className="inline-flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all">
                            Explore All Areas <MapPin size={18} />
                        </button>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <LocationCard
                            image="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800"
                            title="Downtown Maryland"
                            subtitle="Homes & Condos"
                        />
                        <LocationCard
                            image={innerharbor}
                            title="Inner Harbor"
                            subtitle="Luxury & Waterfront"
                        />
                        <LocationCard
                            image={federalhill}
                            title="Federal Hill"
                            subtitle="Historic & Urban"
                        />
                        <LocationCard
                            image={annapolis}
                            title="Annapolis"
                            subtitle="Charming & Coastal"
                        />
                    </div>
                </div>
            </section>

            <HowItWorks />
            <CommissionCalculator />
            <AboutAgent />
            <Comparison />
            <MoveMeterPreview />

            {/* Why Us */}
            <section id="why-us" className="py-[var(--section-py)] bg-slate-900 text-white relative flex flex-col items-center justify-center text-center">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-primary blur-[150px]" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent blur-[150px]" />
                </div>

                <div className="max-w-4xl mx-auto px-[var(--container-px)] relative z-10">
                    <h2 className="text-3xl font-extrabold mb-12 tracking-tight">Why Clients Choose Us</h2>
                    <div className="grid md:grid-cols-3 gap-12">
                        <Feature icon={<Shield className="text-primary" size={24} />} title="Expertise" text="Deep neighborhood knowledge and market insights." />
                        <Feature icon={<Users className="text-primary" size={24} />} title="Advocacy" text="Strong negotiation to maximize your outcomes." />
                        <Feature icon={<Star className="text-primary" size={24} />} title="Full-Service" text="Managing vendors and timelines so you don't have to." />
                    </div>
                </div>
            </section>
        </>
    );
}
