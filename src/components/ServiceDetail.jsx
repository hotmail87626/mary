'use client';

import React, { useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Home, TrendingUp, Briefcase, Hammer, Wrench, FileText, CheckCircle2, Search, MapPin, Shield, Zap, Star, Users, Gavel, Target } from 'lucide-react';
import Image from 'next/image';
import buyerhero from '../assets/buyerhero.png';
import sellerhero from '../assets/sellerpagehero.png';
import investorhero from '../assets/investorhero.png';
import constructionhero from '../assets/constructionhero.png';
import renohero from '../assets/renohero.png';
import dochero from '../assets/dochero.png';

const serviceContents = {
    'buyers': {
        title: 'Buyer Services',
        heroTitle: 'Elevate Your Home Buying Experience',
        heroDesc: 'Expert representation and local insight to help you find, negotiate, and close on your perfect Maryland home with complete confidence.',
        icon: <Home className="text-primary" size={48} />,
        color: 'from-blue-600 to-primary',
        image: buyerhero,
        serviceSectionTitle: 'Comprehensive Buyer Representation',
        serviceSectionDesc: "Our personalized approach ensures you have every advantage in today's competitive market. From first-time buyers to seasoned homeowners, we provide the tools and expertise to secure your ideal property.",
        features: [
            { num: '01', title: 'MLS & Off-Market Search', desc: 'Hyper-targeted searches based on your exact criteria. We uncover hidden gems and off-market opportunities before they hit the open market.', icon: <Search /> },
            { num: '02', title: 'Private House Coordination', desc: 'Priority scheduling for private tours and open houses. We manage your viewing calendar for maximum efficiency and provide expert walkthrough insights.', icon: <Home /> },
            { num: '03', title: 'Neighborhood Insight', desc: 'Local expertise on school ratings, commute times, and upcoming community developments. We help you find a community that fits your lifestyle.', icon: <MapPin /> },
            { num: '04', title: 'Offer & Negotiation', desc: 'Data-driven negotiation strategies to get your offer accepted. We protect your interests and ensure you never overpay for your new home.', icon: <CheckCircle2 /> },
            { num: '05', title: 'Inspection Oversight', desc: 'We coordinate top-tier inspectors and help you navigate repair requests, ensuring your future home is safe and structurally sound.', icon: <Shield /> },
            { num: '06', title: 'Financing Guidance', desc: 'Access to trusted local lenders and expert advice on mortgage structures to find the best financial fit for your purchase power.', icon: <Zap /> },
            { num: '07', title: 'Closing & Walkthrough', desc: 'Meticulous oversight of all closing documents and your final walkthrough to ensure a smooth, surprise-free key handover.', icon: <FileText /> }
        ]
    },
    'sellers': {
        title: 'Seller Services',
        heroTitle: "Maximize Your Home's Selling Potential",
        heroDesc: 'Expert valuation, strategic marketing, and professional negotiation to help you sell your Maryland property at the highest price in the shortest time.',
        icon: <TrendingUp className="text-primary" size={48} />,
        color: 'from-slate-800 to-slate-900',
        image: sellerhero,
        serviceSectionTitle: 'Strategic Listing & Marketing',
        serviceSectionDesc: 'Selling a home requires more than just a sign in the yard. We employ a data-driven, design-forward strategy to position your home for maximum visibility and the highest possible return.',
        features: [
            { num: '01', title: 'Pricing & Market Analysis', desc: 'We analyze recent sales and market velocity to set a price that attracts strong interest while protecting your home\'s equity.', icon: <TrendingUp /> },
            { num: '02', title: 'Pre-Listing Preparation', desc: 'Expert guidance on repairs, staging, and cosmetic improvements that deliver the highest ROI and help your home stand out.', icon: <Hammer /> },
            { num: '03', title: 'Professional Marketing', desc: 'Premium photography, 3D tours, and targeted digital marketing to ensure your property reaches the widest pool of qualified buyers.', icon: <Zap /> },
            { num: '04', title: 'Showings & Events', desc: 'Seamlessly managed private showings and high-profile open houses designed to create urgency and buyer competition.', icon: <Home /> },
            { num: '05', title: 'Offer Review & Negotiation', desc: 'Strategic analysis of multiple offers to maximize your net proceeds while minimizing contractual risks and contingencies.', icon: <FileText /> },
            { num: '06', title: 'Inspection Defense', desc: 'We manage buyer inspections and appraisals, interpreting reports to protect your bottom line from unreasonable repair requests.', icon: <Shield /> },
            { num: '07', title: 'Closing Coordination', desc: 'Stress-free oversight of title, escrow, and documentation to ensure a smooth transition and on-time distribution of funds.', icon: <CheckCircle2 /> }
        ]
    },
    'investors': {
        title: 'Investor Services',
        heroTitle: 'Build Wealth Through Maryland Real Estate',
        heroDesc: 'Identify high-yield opportunities and evaluate deals quickly with reliable market data and expert investment strategy.',
        icon: <Briefcase size={48} />,
        color: 'from-emerald-600 to-emerald-800',
        image: investorhero,
        serviceSectionTitle: 'Investment Strategy & Portfolio Growth',
        serviceSectionDesc: 'We treat your investments with the precision of a financial asset. Our deep market analytics and off-market reach help you identify, evaluate, and scale high-yield real estate opportunities.',
        features: [
            { num: '01', title: 'Property Sourcing', desc: 'Access to high-yield fix-and-flip and rental opportunities. We identify off-market assets with significant equity potential before they hit the open market.', icon: <Search /> },
            { num: '02', title: 'Cash Flow & ROI Analysis', desc: 'Detailed financial modeling including cap rates, cash-on-cash return, and long-term appreciation projections for every potential deal.', icon: <TrendingUp /> },
            { num: '03', title: 'Off-Market & Pocket Listings', desc: 'Leverage our exclusive local network to uncover high-margin opportunities and distressed assets with limited competition.', icon: <Shield /> },
            { num: '04', title: 'Market & Rent Estimates', desc: 'Hyper-local analysis of rental rates, vacancy trends, and neighborhood velocity to validate your income assumptions.', icon: <Zap /> },
            { num: '05', title: 'Rehab & Project Oversight', desc: 'Expert guidance on renovation costs, contractor coordination, and building timelines to ensure your investment stays profitable.', icon: <Hammer /> },
            { num: '06', title: 'Financing & Capital Strategy', desc: 'Guidance on hard money, private lending, and creative financing structures to optimize your leverage and scale your portfolio.', icon: <Briefcase /> },
            { num: '07', title: 'Long-Term Growth Strategy', desc: 'Strategic advice on asset optimization, portfolio diversification, and data-driven exit strategies (1031 exchange, refinance, or hold).', icon: <CheckCircle2 /> }
        ]
    },
    'construction': {
        title: 'Construction Services',
        heroTitle: 'Your Vision, Expertly Built',
        heroDesc: 'Connecting you with Maryland\'s most trusted contractors and managing new build projects from scoping to completion.',
        icon: <Hammer size={48} />,
        color: 'from-slate-700 to-slate-900',
        image: constructionhero,
        serviceSectionTitle: 'Project Management & Build Oversight',
        serviceSectionDesc: 'Navigating new construction requires technical knowledge and strict oversight. We bridge the gap between you and the builders, ensuring your vision is executed on time and exceeding quality standards.',
        features: [
            { num: '01', title: 'Trusted Referrals', desc: 'Vetted local contractors with proven track records in quality and reliability.', icon: <Users /> },
            { num: '02', title: 'Project Scoping', desc: 'Detailed requirement gathering and technical scoping for your construction projects.', icon: <Search /> },
            { num: '03', title: 'Timeline Management', desc: 'Strict oversight of building phases to ensure your project stays on schedule.', icon: <Zap /> },
            { num: '04', title: 'Quality Assurance', desc: 'Regular site visits and quality checks to maintain high building standards.', icon: <Shield /> }
        ]
    },
    'renovation': {
        title: 'Renovation Services',
        heroTitle: 'Transform Your Space',
        heroDesc: 'Expert renovation guidance to maximize your property\'s value through strategic improvements and cost-benefit analysis.',
        icon: <Wrench size={48} />,
        color: 'from-amber-600 to-amber-800',
        image: renohero,
        serviceSectionTitle: 'Value-Added Transformation',
        serviceSectionDesc: "Smart renovations can drastically increase your property's market value. We provide the roadmap for strategic improvements that balance aesthetic appeal with measurable financial ROI.",
        features: [
            { num: '01', title: 'Pre-Sale Planning', desc: 'Targeted improvements that yield the highest return on investment for your home sale.', icon: <TrendingUp /> },
            { num: '02', title: 'Cost-Benefit Analysis', desc: 'We help you decide which renovations are worth the investment based on current market data.', icon: <FileText /> },
            { num: '03', title: 'Estimate Review', desc: 'Expert review of contractor quotes to ensure fair pricing and comprehensive scopes of work.', icon: <CheckCircle2 /> },
            { num: '04', title: 'Material Selection', desc: 'Guidance on modern, high-quality finishes that appeal to today\'s Maryland buyers.', icon: <Star /> }
        ]
    },
    'documentation': {
        title: 'Contracts & Docs',
        heroTitle: 'Legal Precision for Every Deal',
        heroDesc: 'Meticulous management of real estate documentation and deadlines to ensure your interests are always protected.',
        icon: <FileText size={48} />,
        color: 'from-indigo-600 to-indigo-800',
        image: dochero,
        serviceSectionTitle: 'Contractual Accuracy & Risk Mitigation',
        serviceSectionDesc: 'Real estate transactions live and die in the fine print. We provide meticulous oversight of all legal documentation and timelines, shielding you from risk and ensuring a smooth, secure transfer.',
        features: [
            { num: '01', title: 'Purchase Agreements', desc: 'Expert drafting and review of legal contracts to protect your equity and rights.', icon: <FileText /> },
            { num: '02', title: 'Disclosure Oversight', desc: 'Ensuring all legal disclosures are correctly filed to prevent post-sale legal issues.', icon: <Shield /> },
            { num: '03', title: 'Deadline Tracking', desc: 'Active monitoring of all contractual milestones to prevent delays or breaches.', icon: <Zap /> },
            { num: '04', title: 'Title Coordination', desc: 'Seamless coordination with title companies for a clean and efficient property transfer.', icon: <MapPin /> }
        ],
        extraSections: [
            {
                title: 'Professional Representation',
                subtitle: 'Precision and Advocacy for Every Stage of Your Transaction',
                isSplit: true,
                left: {
                    title: 'Buyer Representation',
                    subtitle: 'Strategic Guidance from Offer to Ownership',
                    icon: <Home size={24} />,
                    color: 'text-primary',
                    bullets: [
                        { title: 'Pre-Acquisition Advisory', text: 'Aligning strategy with financial goals, advising on financing structures, and preparing for competitive Maryland markets.' },
                        { title: 'Contract Structuring & Execution', text: 'Expertly managing Residential Contract of Sale, strategic contingency structuring, and escrow compliance.' },
                        { title: 'Closing Oversight', text: 'Coordinating with title companies and attorneys for clear title, accurate tax allocations, and on-time recording.' }
                    ]
                },
                right: {
                    title: 'Seller Representation',
                    subtitle: 'Precision, Compliance & Maximum Value',
                    icon: <TrendingUp size={24} />,
                    color: 'text-slate-900',
                    bullets: [
                        { title: 'Compliance Preparation', text: 'Reviewing deeds, payoff statements, and managing Maryland disclosure vs. disclaimer options and HOA/Lead requirements.' },
                        { title: 'Contract Review & Negotiation', text: 'Evaluating offers with a strategic lens, negotiating timelines, contingencies, and protecting your equity.' },
                        { title: 'Ownership Transfer', text: 'Managing lender communication, settlement statements, and lien clearances for a smooth, surprise-free closing.' }
                    ]
                }
            },
            {
                title: 'Local Expertise That Matters',
                subtitle: "Maryland real estate is not one-size-fits-all. Each county has its nuances that we navigate seamlessly.",
                isExpertise: true,
                items: [
                    { label: 'Montgomery County', text: 'Competitive markets and strict timelines.', icon: <MapPin /> },
                    { label: 'Prince George’s County', text: 'Specific transfer tax considerations.', icon: <MapPin /> },
                    { label: 'Howard & Anne Arundel', text: 'HOA and resale package focus.', icon: <MapPin /> },
                    { label: 'Baltimore County & City', text: 'Title and property history diligence.', icon: <MapPin /> }
                ]
            },
            {
                title: 'Our Commitment to You',
                isCommitment: true,
                items: [
                    { text: 'Discreet, white-glove service', icon: <Shield /> },
                    { text: 'Deep understanding of Maryland law', icon: <Gavel /> },
                    { text: 'Trusted relationships with top professionals', icon: <Users /> },
                    { text: 'Proactive communication at every stage', icon: <Zap /> },
                    { text: 'Investor-minded, detail-driven execution', icon: <Target /> }
                ]
            }
        ]
    }
};

const ServiceDetail = ({ id: initialId }) => {
    const params = useParams();
    const id = initialId || params?.id;
    console.log('ServiceDetail rendering with id:', id);
    const content = serviceContents[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!content) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4">Service Not Found</h2>
                    <Link href="/" className="text-primary font-bold hover:underline flex items-center gap-2 justify-center">
                        <ArrowLeft size={18} /> Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div
            className="bg-white min-h-screen"
        >
            {/* Hero Section */}
            <section className={`min-h-screen flex items-center relative ${content.image ? '' : `bg-gradient-to-br ${content.color}`} text-white overflow-hidden`}>
                {content.image && (
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={content.image}
                            alt={content.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                {!content.image && (
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-white blur-[150px]" />
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white blur-[150px]" />
                    </div>
                )}

                <div className="w-full px-[var(--container-px)] relative z-10 -translate-y-10 md:translate-y-0">
                    <div className="md:pl-12 lg:pl-20">
                        <div className="max-w-4xl">
                            <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-10 backdrop-blur-md border border-white/20">
                                {React.cloneElement(content.icon, { className: "text-white", size: 40 })}
                            </div>
                            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold mb-8 tracking-tight leading-[1.05]">
                                {content.heroTitle}
                            </h1>
                            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mb-12 font-medium">
                                {content.heroDesc}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/consultation" className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-xl font-bold border-none shadow-xl hover:-translate-y-1 transition-all text-center flex items-center justify-center">
                                    Schedule Consultation
                                </Link>
                                <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold backdrop-blur-md hover:bg-white/20 transition-all text-center flex items-center justify-center cursor-pointer">
                                    Explore Process
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Scroll</span>
                        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section id="features" className="py-[var(--section-py)] bg-white">
                <div className="w-full px-[var(--container-px)]">
                    <div className="max-w-4xl mx-auto text-center mb-20">
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
                            {content.serviceSectionTitle}
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-base sm:text-lg font-medium">
                            {content.serviceSectionDesc}
                        </p>
                    </div>

                    <div className={`grid md:grid-cols-2 ${content.features.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-8`}>
                        {content.features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 1, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="bg-white p-10 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group hover:-translate-y-2 transition-all duration-500"
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <span className="text-primary/10 text-5xl font-extrabold leading-none">{feature.num}</span>
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner">
                                        {React.cloneElement(feature.icon, { size: 28 })}
                                    </div>
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 mb-4">{feature.title}</h3>
                                <p className="text-slate-500 text-base leading-relaxed font-medium">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Extra Sections for Documentation */}
            {content.extraSections && content.extraSections.map((section, sIdx) => (
                <section key={sIdx} className={`py-[var(--section-py)] ${sIdx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                    <div className="w-full px-[var(--container-px)] max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">{section.title}</h2>
                            {section.subtitle && <p className="text-slate-600 font-medium max-w-2xl mx-auto">{section.subtitle}</p>}
                        </div>

                        {section.isSplit ? (
                            <div className="grid lg:grid-cols-2 gap-12">
                                {[section.left, section.right].map((side, sideIdx) => (
                                    <div key={sideIdx} className="bg-white p-10 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center ${side.color}`}>
                                                {side.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-extrabold text-slate-900">{side.title}</h3>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{side.subtitle}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-8">
                                            {side.bullets.map((bullet, bIdx) => (
                                                <div key={bIdx} className="flex gap-4">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                                    <div>
                                                        <h4 className="font-bold text-slate-800 mb-1 leading-snug">{bullet.title}</h4>
                                                        <p className="text-slate-500 text-sm leading-relaxed">{bullet.text}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : section.isExpertise ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="group relative bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-10 -mt-10 transition-all group-hover:bg-primary/10" />
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                            {item.icon}
                                        </div>
                                        <h3 className="font-extrabold text-slate-900 mb-3 text-lg leading-tight">{item.label}</h3>
                                        <div className="w-8 h-1 bg-primary/20 mb-4 group-hover:w-16 transition-all" />
                                        <p className="text-slate-500 font-medium text-sm leading-relaxed">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        ) : section.isCommitment ? (
                            <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="group bg-white px-8 py-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                            {React.cloneElement(item.icon, { size: 20 })}
                                        </div>
                                        <span className="font-bold text-slate-800 text-sm tracking-tight">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        ) : section.contentBlocks ? (
                            <div className="grid md:grid-cols-3 gap-8">
                                {section.contentBlocks.map((block, bIdx) => (
                                    <div key={bIdx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                                        <h3 className="text-lg font-bold text-slate-900 mb-4">{block.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{block.text}</p>
                                    </div>
                                ))}
                            </div>
                        ) : section.isChecklist ? (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <CheckCircle2 className="text-primary" size={18} />
                                        </div>
                                        <span className="font-bold text-slate-800 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                                        <h3 className="font-black text-primary mb-2 uppercase tracking-wider text-[10px]">{item.label}</h3>
                                        <p className="text-slate-600 font-medium text-sm">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            ))}

            {/* Other Services Section */}
            <section className="py-[var(--section-py)] bg-slate-50 border-t border-slate-100">
                <div className="w-full px-[var(--container-px)] max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Explore Other Services</h2>
                        <p className="text-slate-500 text-lg font-medium">Discover how else we can assist with your real estate goals.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Object.entries(serviceContents)
                            .filter(([key]) => key !== id)
                            .map(([key, service], idx) => (
                                <Link
                                    key={key}
                                    href={`/services/${key}`}
                                    className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100"
                                >
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className="p-2 bg-slate-100 rounded-lg text-primary">
                                            {React.cloneElement(service.icon, { size: 20 })}
                                        </div>
                                        <h3 className="font-bold text-slate-900">{service.title}</h3>
                                    </div>
                                    <p className="text-sm text-slate-500 line-clamp-2">
                                        {service.heroDesc}
                                    </p>
                                    <div className="mt-4 text-xs font-bold text-primary flex items-center gap-1">
                                        View Service <ArrowRight size={12} />
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-[var(--section-py)] bg-white border-b border-slate-100">
                <div className="w-full px-[var(--container-px)] text-center max-w-4xl mx-auto">
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-8 tracking-tight italic">Ready to Move Forward?</h2>
                    <p className="text-slate-600 mb-12 text-base sm:text-lg font-medium leading-[1.6]">
                        Our team is ready to provide you with the professional guidance and local expertise you need to succeed in the Maryland market.
                    </p>
                    <Link href="/consultation" className="btn-premium inline-block w-full sm:w-auto px-16 py-5 text-lg mb-16 shadow-2xl hover:scale-105 transition-transform">
                        Start Your Journey Today
                    </Link>

                    <div className="pt-12 border-t border-slate-100 max-w-sm mx-auto">
                        <Link href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:underline transition-all">
                            <ArrowLeft size={18} /> Back to Homepage
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;
