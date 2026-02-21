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
            "bg-white border-b border-slate-100 shadow-sm",
            isScrolled ? "py-2" : "py-4"
        )}>
            <div className="container mx-auto px-4 md:px-6">
                <nav className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                            <img 
                                src="/images/logo.jpg" 
                                alt="Iris Build Engineering Logo" 
                                className="h-10 md:h-12 w-auto object-contain"
                            />
                        </div>
                        <div className="hidden sm:block">
                            <span className="block text-sm font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">ИРИС БИЛД</span>
                            <span className="block text-[10px] font-black text-blue-600 tracking-[0.2em] uppercase">ИНЖЕНЕРИНГ</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="text-[12px] font-black text-slate-700 hover:text-blue-600 transition-colors tracking-widest uppercase relative"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-4">
                        <a 
                            href="tel:+359892041499"
                            className="hidden sm:flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-black text-xs hover:bg-slate-900 transition-all shadow-md active:scale-95"
                        >
                            <Phone className="w-4 h-4" />
                            <span>0892 041 499</span>
                        </a>

                        {/* Mobile Menu Toggle */}
                        <button 
                            className="lg:hidden p-2 text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-8 space-y-6 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
                    <ul className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="block text-2xl font-black text-slate-900 tracking-tight"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="pt-6 border-t border-slate-100">
                        <a 
                            href="tel:+359892041499"
                            className="flex items-center justify-center gap-3 bg-blue-600 text-white p-5 rounded-2xl font-black text-lg shadow-lg"
                        >
                            <Phone className="w-6 h-6" />
                            ОБАДИ СЕ СЕГА
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
