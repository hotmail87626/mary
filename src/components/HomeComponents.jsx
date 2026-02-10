'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export const LocationCard = ({ image, title, subtitle }) => (
    <motion.div
        whileHover={{ y: -12 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="group relative h-[300px] sm:h-[380px] rounded-2xl overflow-hidden cursor-pointer shadow-lg"
    >
        <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80 transition-opacity duration-1000 group-hover:opacity-90" />
        <div className="absolute bottom-0 left-0 p-8 text-white z-10 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
            <h4 className="text-xl font-bold mb-1">{title}</h4>
            <p className="text-slate-300 text-sm flex items-center gap-2">
                {subtitle} <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-700" />
            </p>
        </div>
    </motion.div>
);

export const Feature = ({ icon, title, text }) => (
    <div className="flex flex-col items-center">
        <div className="mb-4 p-3 rounded-xl bg-white/5 border border-white/10">{icon}</div>
        <h4 className="text-base font-bold mb-2">{title}</h4>
        <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
    </div>
);
