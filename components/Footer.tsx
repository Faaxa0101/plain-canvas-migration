
import Link from 'next/link';
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
    return (
        <>
            <footer className="bg-slate-900 text-white pt-16 pb-10 sm:pt-20 sm:pb-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 sm:gap-12">
                        {/* Contact Column */}
                        <div className="text-center sm:text-left">
                            <h3 className="text-xl font-black mb-6 sm:mb-8 uppercase tracking-tighter border-b sm:border-none border-white/10 pb-4 sm:pb-0">ВРЪЗКА С НАС</h3>
                            <div className="space-y-6 flex flex-col items-center sm:items-start">
                                <div className="flex items-start gap-4">
                                    <Phone className="w-5 h-5 text-[#efc802] shrink-0 mt-1" />
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Обадете ни се</p>
                                        <a href="tel:+359892041499" className="text-lg font-black hover:text-[#efc802] transition-colors whitespace-nowrap">0892 041 499</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Mail className="w-5 h-5 text-[#efc802] shrink-0 mt-1" />
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Пишете ни</p>
                                        <a href="mailto:elisacvetkova@abv.bg" className="text-base font-black hover:text-[#efc802] transition-colors break-all">elisacvetkova@abv.bg</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg className="w-5 h-5 text-[#efc802] shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                    </svg>
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Последвайте ни</p>
                                        <a href="https://www.facebook.com/sashempokrivi/?locale=bg_BG" target="_blank" rel="noopener noreferrer" className="text-base font-black hover:text-[#efc802] transition-colors">Facebook</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links Column - Optimized for mobile */}
                        <div className="text-center sm:text-left">
                            <h3 className="text-xl font-black mb-6 sm:mb-8 uppercase tracking-tighter border-b sm:border-none border-white/10 pb-4 sm:pb-0">БЪРЗИ ВРЪЗКИ</h3>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-left">
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> НАЧАЛО
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/services">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> УСЛУГИ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/za-nas">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> ЗА НАС
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/ceni">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> ЦЕНИ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/galeria">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> ГАЛЕРИЯ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/blog">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> БЛОГ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/gradove">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> ГРАДОВЕ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/kontakti">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> КОНТАКТИ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/speshen-remont-na-pokrivi">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> СПЕШЕН РЕМОНТ
                                </Link>
                                <Link className="flex items-center gap-2 text-xs font-black hover:text-[#efc802] transition-colors uppercase tracking-tight" href="/services/chastichen-remont-na-pokrivi">
                                    <ChevronRight className="w-4 h-4 text-[#efc802]" /> ЧАСТИЧЕН РЕМОНТ
                                </Link>
                            </div>
                        </div>

                        {/* Useful Info Column */}
                        <div className="text-center sm:text-left">
                            <h3 className="text-xl font-black mb-6 sm:mb-8 uppercase tracking-tighter border-b sm:border-none border-white/10 pb-4 sm:pb-0">РАБОТНО ВРЕМЕ</h3>
                            <div className="space-y-4 text-white/80 text-sm font-medium">
                                <p>Можем да изготвим оферта за ремонт по телефона за София и цялата страна по всяко време.</p>
                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-[#efc802] font-black uppercase text-[10px] tracking-[0.2em] mb-2">Обслужване</p>
                                    <p className="text-base font-black">Понеделник - Неделя: 24/7</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Column */}
                        <div className="text-center sm:text-left">
                            <h3 className="text-xl font-black mb-6 sm:mb-8 uppercase tracking-tighter border-b sm:border-none border-white/10 pb-4 sm:pb-0">РАЙОН</h3>
                            <div className="rounded-2xl overflow-hidden border border-white/10 h-40 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" 
                                    width="100%" 
                                    height="100%" 
                                    frameBorder="0" 
                                    style={{ border: 0 }} 
                                    allowFullScreen
                                    title="Област на обслужване"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <div className="bg-black py-6 sm:py-8 border-t border-white/5">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between architecture items-center gap-4 text-white text-[9px] sm:text-[11px] font-black uppercase tracking-widest">
                    <p className="text-center sm:text-left">© 2026 ИРИС БИЛД ИНЖЕНЕРИНГ. ВСИЧКИ ПРАВА ЗАПАЗЕНИ.</p>
                    <p className="opacity-50 text-center sm:text-right">made by <a href="https://maistor.faaxa.com" className="hover:text-[#efc802] transition-colors underline" rel="noindex nofollow">maistor.faaxa.com</a></p>
                </div>
            </div>
        </>
    );
}
