'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'НАЧАЛО', href: '/' },
        { name: 'КОИ СМЕ НИЕ', href: '/remont' },
        { name: 'ЦЕНИ', href: '/ceni' },
        { name: 'ГАЛЕРИЯ', href: '/galeria' },
        { name: 'КОНТАКТИ', href: '/kontakti' },
    ];

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
            "bg-white border-b",
            isScrolled ? "py-2 shadow-xl border-slate-100" : "py-5 shadow-sm border-slate-50"
        )}>
            <div className="container mx-auto px-4 md:px-6">
                <nav className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                            <img 
                                src="/images/logo.jpg" 
                                alt="Iris Build Engineering Logo" 
                                className="h-10 md:h-14 w-auto object-contain"
                            />
                        </div>
                        <div className="hidden sm:block">
                            <span className="block text-base font-black text-slate-900 leading-none mb-1">ИРИС БИЛД</span>
                            <span className="block text-[11px] font-black text-blue-600 tracking-[0.2em] uppercase">ИНЖЕНЕРИНГ</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="text-[13px] font-black text-slate-800 hover:text-blue-600 transition-colors tracking-widest uppercase relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-5">
                        <a 
                            href="tel:+359892041499"
                            className="hidden sm:flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-slate-900 hover:shadow-2xl transition-all active:scale-95 shadow-[0_10px_30px_rgba(37,99,235,0.3)]"
                        >
                            <Phone className="w-4 h-4" />
                            <span>0892 041 499</span>
                        </a>

                        {/* Mobile Menu Toggle */}
                        <button 
                            className="lg:hidden p-3 text-slate-900 hover:bg-slate-50 rounded-2xl transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-10 space-y-10 shadow-2xl animate-in slide-in-from-top-10 duration-500">
                    <ul className="flex flex-col gap-8">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="block text-3xl font-black text-slate-900 tracking-tighter"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="pt-10 border-t border-slate-100">
                        <a 
                            href="tel:+359892041499"
                            className="flex items-center justify-center gap-4 bg-blue-600 text-white p-6 rounded-[2rem] font-black text-xl shadow-2xl"
                        >
                            <Phone className="w-7 h-7" />
                            ОБАДИ СЕ СЕГА
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
