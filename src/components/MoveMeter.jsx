'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    MapPin,
    Home,
    Heart,
    Briefcase,
    Wallet,
    ChevronRight,
    Info,
    TrendingUp,
    Download
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import movemeterhero from '../assets/movemeterhero.png';

const cities = [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
    "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa",
    "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan",
    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
    "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
    "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
    "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia",
    "Wisconsin", "Wyoming",
    "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX",
    "Phoenix, AZ", "Philadelphia, PA", "San Antonio, TX", "San Diego, CA",
    "Dallas, TX", "San Jose, CA", "Austin, TX", "Jacksonville, FL",
    "Fort Worth, TX", "Columbus, OH", "Charlotte, NC", "San Francisco, CA",
    "Indianapolis, IN", "Seattle, WA", "Denver, CO", "Washington, DC",
    "Baltimore, MD", "Annapolis, MD", "Columbia, MD", "Silver Spring, MD"
];

const CitySearchInput = ({ value, onChange, placeholder, icon }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState(value);
    const filteredCities = cities.filter(city =>
        city.toLowerCase().includes(search.toLowerCase())
    ).slice(0, 5);

    return (
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                {icon}
            </div>
            <input
                type="text"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                onBlur={() => {
                    // Slight delay to allow clicking a suggestion
                    setTimeout(() => setIsOpen(false), 200);
                }}
                placeholder={placeholder}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />

            <AnimatePresence>
                {isOpen && filteredCities.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
                    >
                        {filteredCities.map((city, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    setSearch(city);
                                    onChange(city);
                                    setIsOpen(false);
                                }}
                                className="w-full text-left px-6 py-4 hover:bg-slate-50 transition-colors flex items-center gap-3 border-b border-slate-50 last:border-none"
                            >
                                <MapPin size={16} className="text-slate-300" />
                                <span className="font-bold text-slate-700">{city}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const MoveMeter = () => {
    const router = useRouter();
    const [currentCity, setCurrentCity] = useState("New York, NY");
    const [targetCity, setTargetCity] = useState("Baltimore, MD");
    const [distance, setDistance] = useState(190);
    const [scores, setScores] = useState({
        housing: 82,
        qol: 75,
        jobs: 88,
        living: 65,
        overall: 78
    });

    // Simulate updating scores based on city changes
    useEffect(() => {
        const timer = setTimeout(() => {
            setDistance(Math.floor(Math.random() * 2500) + 50);
            const newScores = {
                housing: Math.floor(Math.random() * 60) + 40,
                qol: Math.floor(Math.random() * 60) + 40,
                jobs: Math.floor(Math.random() * 60) + 40,
                living: Math.floor(Math.random() * 60) + 40,
            };
            const overall = Math.floor((newScores.housing + newScores.qol + newScores.jobs + newScores.living) / 4);
            setScores({ ...newScores, overall });
        }, 500);
        return () => clearTimeout(timer);
    }, [currentCity, targetCity]);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section with Background */}
            <section className="relative h-screen flex items-center pt-24 overflow-hidden">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-slate-900/60 z-10" />
                    <Image
                        src={movemeterhero}
                        alt="The Move Map Hero"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-20 px-[var(--container-px)] -translate-y-10 md:translate-y-0">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-white mb-8 tracking-tight leading-[1.05]"
                    >
                        See How Your Next <br />
                        <span className="text-primary-light italic">Move Scores</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-base md:text-lg max-w-2xl mx-auto mb-12 font-medium"
                    >
                        Compare distances, housing affordability, and quality of life instantly.
                        Get the data you need for your Maryland relocation.
                    </motion.p>

                    {/* Input Section Integrated into Hero */}
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20 backdrop-blur-sm bg-white/95">
                        <div className="grid md:grid-cols-2 gap-8 items-center text-left">
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Current Location</label>
                                    <CitySearchInput
                                        value={currentCity}
                                        onChange={setCurrentCity}
                                        placeholder="Type your current city..."
                                        icon={<MapPin className="text-primary" size={18} />}
                                    />
                                </div>

                                <div className="flex justify-center -my-3 relative z-10">
                                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md border-2 border-white">
                                        <ArrowRight size={16} />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Target Destination</label>
                                    <CitySearchInput
                                        value={targetCity}
                                        onChange={setTargetCity}
                                        placeholder="Type your destination city..."
                                        icon={<MapPin className="text-accent" size={18} />}
                                    />
                                </div>
                            </div>

                            <div className="text-center md:border-l border-slate-100 md:pl-8">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Estimated Distance</p>
                                <div className="text-4xl font-extrabold text-slate-900 mb-1">
                                    {distance.toLocaleString()} <span className="text-xl text-slate-400 font-bold italic">mi</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min((distance / 2500) * 100, 100)}%` }}
                                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent"
                                    />
                                </div>
                                <p className="mt-3 text-slate-400 text-xs italic">"Approximately {Math.round(distance / 60)} hours of driving"</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="py-20 relative z-30">

                {/* Metrics Section */}
                <section className="px-[var(--container-px)] mb-20">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <MetricCard
                                icon={<Home size={24} />}
                                label="Housing Affordability"
                                score={scores.housing}
                                details="Median Price: $425,000"
                                color="emerald"
                            />
                            <MetricCard
                                icon={<Heart size={24} />}
                                label="Quality of Life"
                                score={scores.qol}
                                details="Crime, Schools, Healthcare"
                                color="blue"
                            />
                            <MetricCard
                                icon={<Briefcase size={24} />}
                                label="Job Market"
                                score={scores.jobs}
                                details="Unemployment: 3.2%"
                                color="indigo"
                            />
                            <MetricCard
                                icon={<Wallet size={24} />}
                                label="Living Cost"
                                score={scores.living}
                                details="Index: 104.5"
                                color="amber"
                            />
                        </div>
                    </div>
                </section>

                {/* Overall Score Section */}
                <section className="px-[var(--container-px)]">
                    <div className="max-w-xl mx-auto">
                        <div className="bg-slate-900 rounded-[2.5rem] p-10 text-center relative overflow-hidden shadow-2xl border border-white/5">
                            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary blur-[100px]" />
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent blur-[100px]" />
                            </div>

                            <h3 className="text-xs font-bold text-white/50 mb-8 relative z-10 uppercase tracking-[0.2em]">Overall Move Map Score</h3>

                            <div className="relative inline-flex items-center justify-center mb-8 group cursor-help">
                                <svg className="w-32 h-32 transform -rotate-90">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="transparent"
                                        className="text-white/5"
                                    />
                                    <motion.circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 58}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 58 }}
                                        animate={{ strokeDashoffset: 2 * Math.PI * 58 * (1 - scores.overall / 100) }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className={`${getScoreColor(scores.overall)} transition-colors duration-500`}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                    <span className="text-5xl font-extrabold">{scores.overall}</span>
                                    <span className="text-[10px] font-bold uppercase opacity-60 tracking-widest mt-1">{getScoreLabel(scores.overall)}</span>
                                </div>
                            </div>

                            <div className="relative z-10">
                                <p className="text-slate-400 text-base mb-10 max-w-sm mx-auto font-medium">
                                    Based on your criteria, moving to <span className="text-white font-bold">{targetCity}</span> is a <span className="text-white font-bold italic">{getScoreLabel(scores.overall).toLowerCase()}</span> strategic move.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <button
                                        onClick={() => router.push('/move-report')}
                                        className="bg-primary hover:bg-primary-light text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                    >
                                        See Detailed Report <ChevronRight size={16} />
                                    </button>
                                    <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all border border-white/10 flex items-center justify-center gap-2">
                                        <Download size={16} /> Export PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

const MetricCard = ({ icon, label, score, details, color }) => {
    const colors = {
        emerald: "text-emerald-500 bg-emerald-50",
        blue: "text-blue-500 bg-blue-50",
        indigo: "text-indigo-500 bg-indigo-50",
        amber: "text-amber-500 bg-amber-50"
    };

    const barColors = {
        emerald: "bg-emerald-500",
        blue: "bg-blue-500",
        indigo: "bg-indigo-500",
        amber: "bg-amber-500"
    };

    return (
        <motion.div
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-2xl shadow shadow-slate-200/40 border border-slate-100 relative group overflow-hidden"
        >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${colors[color]}`}>
                {React.cloneElement(icon, { size: 18 })}
            </div>

            <div className="flex justify-between items-end mb-3">
                <div>
                    <h4 className="font-bold text-slate-400 text-[10px] uppercase tracking-wider mb-2">{label}</h4>
                    <p className="text-xl font-extrabold text-slate-900">{score}%</p>
                </div>
            </div>

            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${barColors[color]}`}
                />
            </div>

            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 bg-slate-50 p-2 rounded-lg">
                <TrendingUp size={12} className="text-emerald-500" />
                {details}
            </div>
        </motion.div>
    );
};

const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-500";
    if (score >= 60) return "text-yellow-500";
    return "text-rose-500";
};

const getScoreLabel = (score) => {
    if (score >= 85) return "Exceptional";
    if (score >= 75) return "Great";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Poor";
};

export default MoveMeter;
