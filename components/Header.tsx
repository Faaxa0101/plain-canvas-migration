'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: 'УСЛУГИ', href: '/services' },
        { name: 'ЗА НАС', href: '/za-nas' },
        { name: 'ЦЕНИ', href: '/ceni' },
        { name: 'ГАЛЕРИЯ', href: '/galeria' },
        { name: 'БЛОГ', href: '/blog' },
        { name: 'КОНТАКТИ', href: '/kontakti' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6">
                <nav className="flex items-center justify-between h-14 sm:h-16 md:h-20 gap-2">
                    <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className="bg-white p-0.5 sm:p-1 rounded-lg sm:rounded-xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden shrink-0">
                            <img 
                                src="/images/logo.jpg" 
                                alt="Iris Build Logo" 
                                className="h-7 sm:h-10 md:h-12 w-auto object-contain"
                            />
                        </div>
                        <div className="hidden min-[450px]:block leading-none">
                            <span className="block text-[10px] sm:text-xs font-black text-slate-900 uppercase tracking-tight">ИРИС БИЛД</span>
                            <span className="block text-[8px] sm:text-[9px] font-black text-[#efc802] tracking-[0.1em] sm:tracking-[0.2em] uppercase">ИНЖЕНЕРИНГ</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="text-[11px] xl:text-[12px] font-black text-slate-700 hover:text-[#efc802] transition-colors tracking-widest uppercase relative"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <a 
                            href="tel:+359892041499"
                            className="flex items-center gap-2 bg-[#efc802] text-black px-3 py-2 sm:px-6 sm:py-3 rounded-xl font-black text-[10px] sm:text-xs hover:bg-slate-900 hover:text-white transition-all shadow-md active:scale-95 whitespace-nowrap"
                        >
                            <Phone className="w-3 h-3 sm:w-4 h-4" />
                            <span className="inline">0892 041 499</span>
                        </a>

                        <button 
                            className="lg:hidden p-2 text-slate-900 hover:bg-slate-50 rounded-xl transition-colors shrink-0 z-[110]"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6 text-[#efc802]" /> : <Menu className="w-6 h-6 text-[#efc802]" />}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-14 sm:top-16 bg-white z-[90] overflow-y-auto animate-in fade-in slide-in-from-right duration-300 h-screen">
                    <div className="container mx-auto px-6 py-8 flex flex-col gap-8 pb-32">
                        <ul className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <li key={link.href} className="border-b border-slate-50 pb-4">
                                    <Link 
                                        href={link.href}
                                        className="block text-2xl font-black text-slate-900 tracking-tight hover:text-[#efc802]"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="pt-4">
                            <a 
                                href="tel:+359892041499"
                                className="flex items-center justify-center gap-3 bg-[#efc802] text-black p-5 rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-transform"
                            >
                                <Phone className="w-6 h-6" />
                                ОБАДИ СЕ СЕГА
                            </a>
                            <p className="text-center text-slate-400 text-xs mt-6 font-bold uppercase tracking-widest">Работим 24/7 в цяла България</p>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
