
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'УСЛУГИ', href: '/services' },
        { name: 'ЗА НАС', href: '/za-nas' },
        { name: 'ЦЕНИ', href: '/ceni' },
        { name: 'ГАЛЕРИЯ', href: '/galeria' },
        { name: 'БЛОГ', href: '/blog' },
        { name: 'КОНТАКТИ', href: '/kontakti' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-slate-100 shadow-sm py-2 sm:py-4">
            <div className="container mx-auto px-4 md:px-6">
                <nav className="flex items-center justify-between gap-2">
                    <Link href="/" className="flex items-center gap-2 sm:gap-4 group shrink-0">
                        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                            <img 
                                src="/images/logo.jpg" 
                                alt="Iris Build Engineering Logo" 
                                className="h-8 sm:h-10 md:h-12 w-auto object-contain"
                            />
                        </div>
                        <div className="hidden min-[450px]:block">
                            <span className="block text-[10px] sm:text-sm font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">ИРИС БИЛД</span>
                            <span className="block text-[8px] sm:text-[10px] font-black text-[#efc802] tracking-[0.15em] sm:tracking-[0.2em] uppercase">ИНЖЕНЕРИНГ</span>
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
                            <span>0892 041 499</span>
                        </a>

                        <button 
                            className="lg:hidden p-2 text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 h-6" /> : <Menu className="w-5 h-5 sm:w-6 h-6 text-[#efc802]" />}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 sm:p-8 space-y-6 shadow-xl animate-in slide-in-from-top duration-300">
                    <ul className="flex flex-col gap-4 sm:gap-6">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="block text-xl sm:text-2xl font-black text-slate-900 tracking-tight hover:text-[#efc802]"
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
                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black p-4 sm:p-5 rounded-2xl font-black text-base sm:text-lg shadow-lg"
                        >
                            <Phone className="w-5 h-5 sm:w-6 h-6" />
                            ОБАДИ СЕ СЕГА
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
