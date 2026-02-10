import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';

const Footer = () => (
    <footer id="contact" className="py-12 bg-white border-t border-slate-100">
        <div className="w-full px-[var(--container-px)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                <div className="lg:col-span-2 text-center sm:text-left">
                    <h3 className="text-2xl font-extrabold text-primary mb-6">Maryland Realty</h3>
                    <p className="text-slate-500 max-w-sm mx-auto sm:mx-0 mb-8 leading-relaxed font-medium">
                        Dedicated real estate experts serving the Maryland community with integrity, passion, and unparalleled local knowledge.
                    </p>
                    <div className="flex justify-center sm:justify-start gap-4">
                        <SocialIcon icon={<Instagram size={20} />} />
                        <SocialIcon icon={<Facebook size={20} />} />
                        <SocialIcon icon={<Twitter size={20} />} />
                    </div>
                </div>

                <div className="text-center sm:text-left">
                    <h4 className="font-bold text-slate-900 mb-6">Contact Us</h4>
                    <ul className="flex flex-col items-center sm:items-start gap-4 text-slate-500 text-sm">
                        <li className="flex items-center gap-3"><Phone size={16} /> +1 (XXX) XXX-XXXX</li>
                        <li className="flex items-center gap-3"><Mail size={16} /> contact@marylandrealty.com</li>
                        <li className="flex items-center gap-3"><MapPin size={16} /> Serving All Maryland Areas</li>
                    </ul>
                </div>

                <div className="text-center sm:text-left">
                    <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
                    <ul className="flex flex-col items-center sm:items-start gap-4 text-slate-500 text-sm">
                        <li><Link href="/#home" className="hover:text-primary transition-colors">Home</Link></li>
                        <li><Link href="/#services" className="hover:text-primary transition-colors">Services</Link></li>
                        <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                    </ul>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
                © {new Date().getFullYear()} Maryland Realty. All Rights Reserved. • Designed with Passion
            </div>
        </div>
    </footer>
);

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all">
        {icon}
    </a>
);

export default Footer;
