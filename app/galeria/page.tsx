'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { Phone, ArrowRight, Camera } from 'lucide-react';

const IMAGES = [
    { id: '1', type: 'repair', src: '/images/2021-1.jpg', alt: 'Ремонт на покриви София 2021' },
    { id: '2', type: 'repair', src: '/images/2021-2.jpg', alt: 'Ремонт на покриви Пловдив 2021' },
    { id: '3', type: 'repair', src: '/images/2021-3.jpg', alt: 'Ремонт на покриви Варна 2021' },
    { id: '4', type: 'repair', src: '/images/2021-4.jpg', alt: 'Ремонт на покриви Бургас 2021' },
    { id: '5', type: 'repair', src: '/images/2021-5.jpg', alt: 'Ремонт на покриви Благоевград 2021' },
    { id: '6', type: 'repair', src: '/images/remont-pokrivi-a1.jpg', alt: 'Професионален ремонт на покрив' },
    { id: '7', type: 'repair', src: '/images/2020-1.jpg', alt: 'Ремонт на покриви Враца' },
    { id: '8', type: 'repair', src: '/images/2020-4.jpg', alt: 'Качествен ремонт на покриви' },
    { id: '9', type: 'repair', src: '/images/2020-5.jpg', alt: 'Майстори за ремонт на покриви' },
    { id: '10', type: 'new', src: '/images/2020-6.jpg', alt: 'Изграждане на нови покриви' },
    { id: '11', type: 'hydro', src: '/images/2020-7.jpg', alt: 'Хидроизолация на покриви София' },
    { id: '12', type: 'new', src: '/images/2020-8.jpg', alt: 'Ремонт на покриви цени' },
    { id: '13', type: 'repair', src: '/images/2020-9.jpg', alt: 'Покривни ремонти България' },
    { id: '14', type: 'repair', src: '/images/2020-10.jpg', alt: 'Ремонт на покрив на къща' },
    { id: '15', type: 'repair', src: '/images/2020-11.jpg', alt: 'Спешен ремонт на покрив' },
    { id: '16', type: 'new', src: '/images/remont-pokrivi-a2.jpg', alt: 'Нова покривна конструкция' },
    { id: '17', type: 'new', src: '/images/remont-pokrivi-a26.jpg', alt: 'Завършен обект с керемиди' },
    { id: '18', type: 'hydro', src: 'https://picsum.photos/seed/hydro-gal-1/800/800', alt: 'Хидроизолация на плосък покрив' },
    { id: '19', type: 'hydro', src: 'https://picsum.photos/seed/hydro-gal-2/800/800', alt: 'Течна гума за тераса' },
];

const CATEGORIES = [
    { id: 'all', name: 'ВИЖ ВСИЧКИ' },
    { id: '2021', name: 'РЕМОНТИ ПРЕЗИ 2021' },
    { id: 'repair', name: 'РЕМОНТ НА ПОКРИВИ' },
    { id: 'hydro', name: 'ХИДРОИЗОЛАЦИЯ НА ПОКРИВИ' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredImages = activeCategory === 'all' 
        ? IMAGES 
        : activeCategory === '2021'
            ? IMAGES.filter(img => img.alt.includes('2021'))
            : IMAGES.filter(img => img.type === activeCategory);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Gallery Header Section */}
            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Доказано Качество</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        Реализирани Обекти
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Разгледайте нашите проекти за ремонт на покриви в София, Варна, Бургас, Пловдив и цялата страна.
                    </p>
                </div>
            </div>

            {/* Redesigned Category Filter Section to match screenshot */}
            <div className="bg-white border-b border-slate-100 sticky top-[72px] z-50">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-8 py-4 rounded-full font-black text-xs md:text-sm uppercase tracking-tight transition-all duration-300 ${
                                    activeCategory === cat.id
                                    ? 'bg-[#efc802] text-white shadow-xl shadow-[#efc802]/20 scale-105'
                                    : 'text-slate-900 hover:text-[#efc802]'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gallery Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredImages.map((img) => (
                            <div 
                                key={img.id} 
                                className="group relative aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-xl border border-slate-100 animate-in fade-in zoom-in duration-500"
                            >
                                <img 
                                    src={img.src} 
                                    alt={img.alt} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-8 backdrop-blur-[2px]">
                                    <Camera className="w-12 h-12 text-[#efc802] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="text-white font-black text-center uppercase tracking-tighter text-lg leading-tight transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        {img.alt}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredImages.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-slate-400 font-bold">Няма намерени снимки в тази категория.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* High-Conversion CTA Section */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#efc802]/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                            <div className="text-center lg:text-left">
                                <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
                                    Харесва ли ви <br />
                                    <span className="text-[#efc802]">работата ни?</span>
                                </h2>
                                <p className="text-slate-400 text-lg font-medium max-w-md mx-auto lg:mx-0">
                                    Вашият покрив може да бъде следващият ни успех. Обслужваме София, Пловдив, Варна и Бургас.
                                </p>
                            </div>
                            
                            <div className="flex flex-col gap-4 w-full lg:w-auto">
                                <a 
                                    href="tel:+359892041499" 
                                    className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-6 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-xl active:scale-95"
                                >
                                    <Phone className="w-6 h-6" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="flex items-center justify-center gap-3 bg-white/10 text-white px-10 py-6 rounded-2xl font-black text-xl hover:bg-white/20 transition-all border border-white/20"
                                >
                                    СВЪРЖЕТЕ СЕ С НАС <ArrowRight className="w-6 h-6 text-[#efc802]" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
