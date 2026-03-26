
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { Camera } from 'lucide-react';

const IMAGES = [
    { id: '2021-1', src: 'https://i.ibb.co/yBkyM6p8/2021-1.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-2', src: 'https://i.ibb.co/KcYxCzr0/2021-2.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-3', src: 'https://i.ibb.co/Q72784KJ/2021-3.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-4', src: 'https://i.ibb.co/60YQQyQQ/2021-4.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-5', src: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2020-4', src: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg', alt: 'Ремонт на покрив София', type: 'repair' },
    { id: '2020-5', src: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg', alt: 'Ремонт на покрив Пловдив', type: 'repair' },
    { id: 'hydro-1', src: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg', alt: 'Хидроизолация с воалит', type: 'hydro' },
    { id: 'hydro-2', src: 'https://i.ibb.co/6RHzczVT/remont-pokrivi-a22.jpg', alt: 'Хидроизолация на тераси', type: 'hydro' },
    { id: 'hydro-3', src: 'https://i.ibb.co/pvXVDNL2/remont-pokrivi-a23.jpg', alt: 'Течна гума за покриви', type: 'hydro' }
];

const CATEGORIES = [
    { id: 'all', name: 'ВИЖ ВСИЧКИ' },
    { id: '2021', name: 'РЕМОНТИ ПРЕЗ 2021' },
    { id: 'repair', name: 'РЕМОНТ НА ПОКРИВИ' },
    { id: 'hydro', name: 'ХИДРОИЗОЛАЦИЯ' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredImages = activeCategory === 'all' 
        ? IMAGES 
        : activeCategory === '2021'
            ? IMAGES.filter(img => img.tag === '2021')
            : IMAGES.filter(img => img.type === activeCategory);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-20 sm:pt-24 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Доказано Качество</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Галерия: Изпълнени Обекти за Ремонт на Покриви и Хидроизолация
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Разгледайте нашите проекти в София, Варна, Бургас, Пловдив и цялата страна. Качествено изпълнение con 15г. гаранция.
                    </p>
                </div>
            </div>

            <div className="bg-white border-b border-slate-100">
                <div className="container mx-auto px-4 py-6 sm:py-8">
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-3 sm:px-8 sm:py-4 rounded-full font-black text-[10px] sm:text-sm uppercase tracking-tight transition-all duration-300 active:scale-95 ${
                                    activeCategory === cat.id
                                    ? 'bg-[#efc802] text-white shadow-xl shadow-[#efc802]/20 scale-105'
                                    : 'text-slate-900 hover:text-[#efc802] bg-slate-50'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        {filteredImages.map((img) => (
                            <div 
                                key={img.id} 
                                className="group relative aspect-square rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden bg-white shadow-xl border border-slate-100 animate-in fade-in zoom-in duration-500"
                            >
                                <img 
                                    src={img.src} 
                                    alt={img.alt} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 sm:p-8 backdrop-blur-[2px]">
                                    <Camera className="w-8 h-8 sm:w-12 sm:h-12 text-[#efc802] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="text-white font-black text-center uppercase tracking-tighter text-base sm:text-lg leading-tight transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        {img.alt}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
